import React, { useState, useEffect } from "react";
import "./Appointment.css";

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    doctor: "",
    date: "",
    time: "",
    notes: "",
  });

  const [bookedSlots, setBookedSlots] = useState([]);

  // Clinic timings (local time, not UTC)
  const clinicHours = {
    "Darman Clinic": { open: "09:00", close: "17:00" },
    "Islamabad Clinic": { open: "10:00", close: "23:00" },
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔹 reusable fetchBookedSlots function
  const fetchBookedSlots = async (doctor, date) => {
    if (!doctor || !date) return;

    try {
      const dayUtc = new Date(date + "T00:00:00Z").toISOString();

      const response = await fetch(
        `http://localhost:5026/api/appointments/day?doctor=${encodeURIComponent(
          doctor
        )}&dayUtc=${dayUtc}`
      );

      if (response.ok) {
        const data = await response.json();

        // Normalize booked slots into "HH:mm"
        const slots = data.map((appt) => {
          const local = new Date(appt.startUtc);
          local.setSeconds(0, 0); // 🔹 force seconds/millis to 0
          const hh = local.getHours().toString().padStart(2, "0");
          const mm = local.getMinutes().toString().padStart(2, "0");
          return `${hh}:${mm}`;
        });

        setBookedSlots(slots);
      }
    } catch (err) {
      console.error("Failed to fetch booked slots", err);
    }
  };

  // 🔹 Run when doctor/date changes
  // 🔹 Run when doctor/date changes
  useEffect(() => {
    fetchBookedSlots(formData.doctor, formData.date);

    // 🔹 Poll every 10 seconds to refresh slots
    const interval = setInterval(() => {
      fetchBookedSlots(formData.doctor, formData.date);
    }, 10000);

    // cleanup when doctor/date changes or component unmounts
    return () => clearInterval(interval);
  }, [formData.doctor, formData.date]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 1) combine date + time into local Date object
      const local = new Date(`${formData.date}T${formData.time}`);

      // 2) convert to UTC ISO string
      const startUtc = local.toISOString();

      // 3) prepare payload
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        doctor: formData.doctor,
        startUtc,
        durationMinutes: 30, // fixed duration
        notes: formData.notes || null,
      };

      // 4) send to backend
      const response = await fetch("http://localhost:5026/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const data = await response.json();
        alert("✅ Appointment booked successfully!");
        console.log("Saved appointment:", data);

        // refresh booked slots 🔹
        fetchBookedSlots(formData.doctor, formData.date);

        // reset form but keep doctor/date so user sees updated slots
        setFormData((prev) => ({
          ...prev,
          name: "",
          email: "",
          phone: "",
          time: "",
          notes: "",
        }));
      } else {
        const err = await response.json().catch(() => ({}));
        alert(`❌ Booking failed: ${err.message || response.statusText}`);
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("❌ Failed to connect to server. Is backend running?");
    }
  };

  // generate time slots between open/close (12-hour format with AM/PM)
  function generateTimeSlots(start, end, booked = []) {
    const slots = [];
    let [sh, sm] = start.split(":").map(Number);
    let [eh, em] = end.split(":").map(Number);

    let startTime = new Date();
    startTime.setHours(sh, sm, 0, 0);
    let endTime = new Date();
    endTime.setHours(eh, em, 0, 0);

    while (startTime <= endTime) {
      const hours = startTime.getHours();
      const minutes = startTime.getMinutes();

      // Value for backend (24h format)
      const value = `${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}`;

      // Label for user (12h format with AM/PM)
      const ampm = hours >= 12 ? "PM" : "AM";
      const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
      const formattedMinutes = minutes.toString().padStart(2, "0");
      const label = `${formattedHours}:${formattedMinutes} ${ampm}`;

      if (!booked.includes(value)) {
        slots.push({ value, label });
      }

      startTime.setMinutes(startTime.getMinutes() + 30);
    }
    return slots;
  }

  // determine today for date input
  const today = new Date().toISOString().split("T")[0];
  const selectedClinic = formData.doctor;

  return (
    <div className="appointment-container">
      <h2 className="appointment-title">Book an Appointment</h2>

      <form className="appointment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Your Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <select
          name="doctor"
          value={formData.doctor}
          onChange={handleChange}
          required
        >
          <option value="">Select Doctor / Clinic</option>
          <option value="Darman Clinic">
            Dr. Suleman Sulehri – Darman Clinic
          </option>
          <option value="Islamabad Clinic">
            Dr. Rizwan Rajpoot – Islamabad Clinic
          </option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
          min={today} // block past dates
        />

        <select
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        >
          <option value="">Select Time</option>
          {selectedClinic &&
            generateTimeSlots(
              clinicHours[selectedClinic].open,
              clinicHours[selectedClinic].close,
              bookedSlots // 🔹 filter out booked slots
            ).map((slot) => (
              <option key={slot.value} value={slot.value}>
                {slot.label}
              </option>
            ))}
        </select>

        <textarea
          name="notes"
          placeholder="Reason for visit / Additional notes"
          value={formData.notes}
          onChange={handleChange}
          rows="4"
        ></textarea>

        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
}
