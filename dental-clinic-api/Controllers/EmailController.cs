using Microsoft.AspNetCore.Mvc;
using dental_clinic_api.Services;

namespace dental_clinic_api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestEmailController : ControllerBase
    {
        private readonly IEmailService _emailService;

        public TestEmailController(IEmailService emailService)
        {
            _emailService = emailService;
        }

        // GET: api/testemail?to=someone@example.com
        [HttpGet]
        public async Task<IActionResult> SendTestEmail([FromQuery] string to)
        {
            if (string.IsNullOrWhiteSpace(to))
                return BadRequest("Recipient email address is required.");

            var subject = "📧 Test Email from Dental Clinic API";
            var body = @"
                <h2>Hello!</h2>
                <p>This is a <b>test email</b> from your Dental Clinic API.</p>
                <p>If you received this, your SMTP settings are working ✅</p>
            ";

            try
            {
                await _emailService.SendEmailAsync(to, subject, body);
                return Ok($"✅ Test email sent successfully to {to}");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"❌ Failed to send email: {ex.Message}");
            }
        }
    }
}
