using dental_clinic_api.DTOs;

namespace dental_clinic_api.Services
{
    public interface IAppointmentService
    {
         Task<AppointmentReadDto?> GetAsync(int id);
        Task<(bool Ok, string? Error, AppointmentReadDto? Data)> CreateAsync(AppointmentCreateDto dto);
        Task<List<AppointmentReadDto>> ForDoctorDayAsync(string doctor, DateTime dayUtc);
    
    }
}