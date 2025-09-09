using dental_clinic_api.DTOs;
using dental_clinic_api.Services;
using Microsoft.AspNetCore.Mvc;

namespace dental_clinic_api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AppointmentsController : ControllerBase
    {
        private readonly IAppointmentService _svc;
        public AppointmentsController(IAppointmentService svc) => _svc = svc;

        [HttpGet("{id:int}")]
        public async Task<IActionResult> Get(int id)
        {
            var a = await _svc.GetAsync(id);
            return a is null ? NotFound() : Ok(a);
        }

        [HttpGet("day")]
        public async Task<IActionResult> ForDay([FromQuery] string doctor, [FromQuery] DateTime dayUtc)
        {
            if (string.IsNullOrWhiteSpace(doctor)) return BadRequest(new { message = "doctor is required" });
            var items = await _svc.ForDoctorDayAsync(doctor, DateTime.SpecifyKind(dayUtc, DateTimeKind.Utc));
            return Ok(items);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] AppointmentCreateDto dto)
        {
            var (ok, error, data) = await _svc.CreateAsync(dto);
            if (!ok) return BadRequest(new { message = error });
            return CreatedAtAction(nameof(Get), new { id = data!.Id }, data);
        }
    }
}