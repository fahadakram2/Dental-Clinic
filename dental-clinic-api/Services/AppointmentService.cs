using dental_clinic_api.Models;
using dental_clinic_api.DTOs;
using dental_clinic_api.Repositories;

namespace dental_clinic_api.Services
{
    public class AppointmentService : IAppointmentService
    {
        private readonly IAppointmentRepository _repo;
        private readonly IEmailService _email; // ✅ inject email service

        // Doctor email addresses
        private static readonly Dictionary<string, string> DoctorEmails = new()
        {
            { "Darman Clinic", "fr1727167@gmail.com" },
            { "Islamabad Clinic", "fahad.bsit665@iiu.edu.pk" }
        };

        // ✅ Business rule: Clinic opening hours
        private static readonly Dictionary<string, (TimeSpan Open, TimeSpan Close)> ClinicHours =
            new()
            {
                { "Darman Clinic", (new TimeSpan(9, 0, 0), new TimeSpan(17, 0, 0)) },  // 9 AM – 5 PM
                { "Islamabad Clinic", (new TimeSpan(11, 0, 0), new TimeSpan(23, 0, 0)) } // 11 AM – 11 PM
            };

        public AppointmentService(IAppointmentRepository repo, IEmailService email)
        {
            _repo = repo;
            _email = email;
        }

        public async Task<AppointmentReadDto?> GetAsync(int id)
        {
            var a = await _repo.GetByIdAsync(id);
            return a is null ? null : Map(a);
        }

        public async Task<(bool Ok, string? Error, AppointmentReadDto? Data)> CreateAsync(AppointmentCreateDto dto)
        {

            // ✅ Basic validation
            if (dto.DurationMinutes < 15 || dto.DurationMinutes > 30)
                return (false, "Duration must be between 15 and 30 minutes.", null);

            if (string.IsNullOrWhiteSpace(dto.Doctor))
                return (false, "Doctor is required.", null);

            if (string.IsNullOrWhiteSpace(dto.Name) || string.IsNullOrWhiteSpace(dto.Email) || string.IsNullOrWhiteSpace(dto.Phone))
                return (false, "Name, Email, and Phone are required.", null);

            var start = DateTime.SpecifyKind(dto.StartUtc, DateTimeKind.Utc); // ensure UTC
            var end = start.AddMinutes(dto.DurationMinutes);

            if (start.DayOfWeek == DayOfWeek.Friday)
                return (false, "Clinic is closed on Fridays.", null);

            // ✅ Clinic hours validation
            if (ClinicHours.TryGetValue(dto.Doctor, out var hours))
            {
                var localStart = start.ToLocalTime().TimeOfDay;
                var localEnd = end.ToLocalTime().TimeOfDay;

                if (localStart < hours.Open || localEnd > hours.Close)
                {
                    return (false, $"Clinic hours for {dto.Doctor} are {hours.Open:hh\\:mm} – {hours.Close:hh\\:mm}.", null);
                }
            }
            else
            {
                return (false, "Unknown clinic selected.", null);
            }

            // ✅ Past date validation
            if (start < DateTime.UtcNow)
            {
                return (false, "Cannot book an appointment in the past.", null);
            }

            // ✅ Overlap check
            var possibleConflicts = await _repo.ForDoctorRangeAsync(dto.Doctor, start, end);
            bool overlap = possibleConflicts.Any(a =>
            {
                var aStart = a.StartUtc;
                var aEnd = a.StartUtc.AddMinutes(a.DurationMinutes);
                return start < aEnd && end > aStart;
            });

            if (overlap)
                return (false, "Time slot is already booked for this doctor.", null);

            // ✅ Save to database
            var entity = new Appointment
            {
                StartUtc = start,
                DurationMinutes = dto.DurationMinutes,
                Doctor = dto.Doctor.Trim(),
                Name = dto.Name.Trim(),
                Email = dto.Email.Trim(),
                Phone = dto.Phone.Trim(),
                Notes = dto.Notes?.Trim()
            };

            try
            {

                await _repo.AddAsync(entity);
                await _repo.SaveAsync();

                TimeZoneInfo tz = TimeZoneInfo.FindSystemTimeZoneById("Pakistan Standard Time");
                var localTime = TimeZoneInfo.ConvertTimeFromUtc(entity.StartUtc, tz);

                // ✅ Send emails
                var appointmentInfo = $@"
                    <h3>Appointment Details</h3>
                    <p><b>Patient:</b> {entity.Name}</p>
                    <p><b>Email:</b> {entity.Email}</p>
                    <p><b>Phone:</b> {entity.Phone}</p>
                    <p><b>Doctor/Clinic:</b> {entity.Doctor}</p>
                    <p><b>Date & Time:</b> {localTime:hh:mm tt, MMM dd yyyy}</p>
                    <p><b>Duration:</b> {entity.DurationMinutes} minutes</p>
                    <p><b>Notes:</b> {entity.Notes}</p>
                ";

                // Fire-and-forget: don't block user request while sending email
                _ = Task.Run(async () =>
                {
                    try
                    {
                        // Send confirmation to patient
                        await _email.SendEmailAsync(entity.Email, "✅ Appointment Confirmed", appointmentInfo);

                        // Send notification to doctor
                        if (DoctorEmails.TryGetValue(entity.Doctor, out var doctorEmail))
                        {
                            await _email.SendEmailAsync(doctorEmail, "📅 New Appointment Booked", appointmentInfo);
                        }
                    }
                    catch (Exception ex)
                    {
                        // TODO: log error somewhere, but don't throw (to avoid affecting API)
                        Console.WriteLine($"❌ Failed to send email: {ex.Message}");
                    }
                });


            }
            catch (Exception ex)
            {
                // Log the exception (not implemented here)
                return (false, "Error while saving appointment." + ex.Message, null);
            }


            return (true, null, Map(entity));
        }

        public async Task<List<AppointmentReadDto>> ForDoctorDayAsync(string doctor, DateTime dayUtc)
        {
            var from = dayUtc.Date;
            var to = from.AddDays(1);
            var list = await _repo.ForDoctorRangeAsync(doctor, from, to);
            return list.OrderBy(a => a.StartUtc).Select(Map).ToList();
        }

        private static AppointmentReadDto Map(Appointment a) => new()
        {
            Id = a.Id,
            Doctor = a.Doctor,
            Name = a.Name,
            Email = a.Email,
            Phone = a.Phone,
            StartUtc = a.StartUtc,
            DurationMinutes = a.DurationMinutes,
            Notes = a.Notes
        };
    }
}
