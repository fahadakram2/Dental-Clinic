using dental_clinic_api.Models;
using Microsoft.EntityFrameworkCore;

namespace dental_clinic_api.Data
{
    public class DentalClinicDbContext : DbContext
    {
        public DentalClinicDbContext(DbContextOptions<DentalClinicDbContext> options)
            : base(options)
        {
        }

        public DbSet<Appointment> Appointments => Set<Appointment>();

          protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            var a = modelBuilder.Entity<Appointment>();
            a.Property(p => p.Doctor).HasMaxLength(120).IsRequired();
            a.Property(p => p.Name).HasMaxLength(120).IsRequired();
            a.Property(p => p.Email).HasMaxLength(200).IsRequired();
            a.Property(p => p.Phone).HasMaxLength(40).IsRequired();
            a.Property(p => p.Notes).HasMaxLength(500);

            // index to speed up conflict checks per doctor
            a.HasIndex(p => new { p.Doctor, p.StartUtc });
        }
    }
}