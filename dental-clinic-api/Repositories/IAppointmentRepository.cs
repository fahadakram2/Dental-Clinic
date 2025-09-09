using dental_clinic_api.Models;

namespace dental_clinic_api.Repositories
{
    public interface IAppointmentRepository
    {
        Task<Appointment?> GetByIdAsync(int id);
        Task<List<Appointment>> ForDoctorRangeAsync(string doctor, DateTime fromUtc, DateTime toUtc);
        Task AddAsync(Appointment a);
        Task SaveAsync();
    }
}