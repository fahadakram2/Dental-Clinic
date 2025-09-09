using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Options;

namespace dental_clinic_api.Services
{
    public class EmailSettings
    {
        public string SmtpServer { get; set; } = string.Empty;
        public int Port { get; set; }
        public string SenderName { get; set; } = string.Empty;
        public string SenderEmail { get; set; } = string.Empty;
        public string Username { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    public interface IEmailService
    {
        Task SendEmailAsync(string to, string subject, string body);
    }

    public class EmailService : IEmailService
    {
        private readonly EmailSettings _settings;

        public EmailService(IOptions<EmailSettings> settings)
        {
            _settings = settings.Value;
        }

        public async Task SendEmailAsync(string to, string subject, string body)
        {
            Console.WriteLine($"📧 Using From: {_settings.SenderEmail}");

            var mail = new MailMessage
            {
                From = new MailAddress(_settings.SenderEmail, _settings.SenderName),
                Subject = subject,
                Body = body,
                IsBodyHtml = true
            };

            mail.To.Add(to);

            try
            {
                using var client = CreateSmtpClient(_settings.SmtpServer, _settings.Port);
                Console.WriteLine($"📡 Trying SMTP {_settings.SmtpServer}:{_settings.Port} ...");
                await client.SendMailAsync(mail);
                Console.WriteLine("✅ Email sent successfully");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Failed to send email: {ex.Message}");
                throw;
            }
        }

        private SmtpClient CreateSmtpClient(string host, int port)
        {
            return new SmtpClient(host, port)
            {
                DeliveryMethod = SmtpDeliveryMethod.Network,
                UseDefaultCredentials = false,
                EnableSsl = true, // Gmail requires STARTTLS
                Timeout = 20000,
                Credentials = new NetworkCredential(_settings.Username, _settings.Password)
            };
        }
    }
}
