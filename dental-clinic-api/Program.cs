using dental_clinic_api.Data;
using Microsoft.EntityFrameworkCore;
using dental_clinic_api.Repositories;
using dental_clinic_api.Services;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<DentalClinicDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.Configure<EmailSettings>(
    builder.Configuration.GetSection("EmailSettings"));
builder.Services.AddTransient<IEmailService, EmailService>();


builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();

builder.Services.AddScoped<IAppointmentRepository, AppointmentRepository>();
builder.Services.AddScoped<IAppointmentService, AppointmentService>();

var allowedOrigins = new[] { "http://localhost:3000" };

builder.Services.AddCors(opts =>
{
    opts.AddPolicy("Frontend", p => p
        .WithOrigins(allowedOrigins)
        .AllowAnyHeader()
        .AllowAnyMethod());
});

var app = builder.Build();

app.UseHttpsRedirection();
app.UseCors("Frontend");  // put this before MapControllers
app.MapControllers();

app.Run();


