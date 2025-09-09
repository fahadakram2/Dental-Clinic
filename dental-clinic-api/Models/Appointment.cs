namespace dental_clinic_api.Models
{
    public class Appointment
    {
        public int Id { get; set; }

        // scheduling
        public DateTime StartUtc { get; set; }       // always store UTC
        public int DurationMinutes { get; set; }     // e.g., 30

        // who/where
        public string Doctor { get; set; } = null!;  // "Darman Clinic" / "Islamabad Clinic" etc.

        // contact details captured from your form
        public string Name  { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Phone { get; set; } = null!;

        // optional
        public string? Notes { get; set; }
    }
}