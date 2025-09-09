namespace dental_clinic_api.DTOs
{
     // client -> server (when creating)
    public class AppointmentCreateDto
    {
        public string Name  { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Phone { get; set; } = null!;
        public string Doctor { get; set; } = null!;

        // combine date+time in React and send one ISO string
        public DateTime StartUtc { get; set; }

        public int DurationMinutes { get; set; } = 30; // default 30
        public string? Notes { get; set; }
    }

    // server -> client (read)
    public class AppointmentReadDto
    {
        public int Id { get; set; }
        public string Doctor { get; set; } = null!;
        public string Name { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Phone { get; set; } = null!;
        public DateTime StartUtc { get; set; }
        public int DurationMinutes { get; set; }
        public string? Notes { get; set; }
    }
}