using dental_clinic_api.Models;
using dental_clinic_api.Data;
using Microsoft.EntityFrameworkCore;

namespace dental_clinic_api.Repositories
{
    public class AppointmentRepository : IAppointmentRepository
    {
        private readonly DentalClinicDbContext _db;
        public AppointmentRepository(DentalClinicDbContext db) => _db = db;

        public Task<Appointment?> GetByIdAsync(int id) =>
            _db.Appointments.AsNoTracking().FirstOrDefaultAsync(a => a.Id == id);

        public Task<List<Appointment>> ForDoctorRangeAsync(string doctor, DateTime fromUtc, DateTime toUtc) =>
            _db.Appointments
               .Where(a => a.Doctor == doctor && a.StartUtc < toUtc && a.StartUtc.AddMinutes(a.DurationMinutes) > fromUtc)
               .AsNoTracking()
               .ToListAsync();

        public Task AddAsync(Appointment a)
        {
            _db.Appointments.Add(a);
            return Task.CompletedTask;
        }

        public Task SaveAsync() => _db.SaveChangesAsync();
    }

}

