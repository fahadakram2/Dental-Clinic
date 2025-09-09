import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [activeMap, setActiveMap] = useState(null);

  return (
    <div className="contact-container">
      <h2 className="contact-title">Our Clinics</h2>

      <div className="clinic-cards">
        {/* Darman Clinic */}
        <div className="clinic-card" onClick={() => setActiveMap("darman")}>
          <h3>Darman Clinic</h3>
          <p>Near HFC, Darman City</p>
          <p>📞 +92 300 1234567</p>
          <div className="mini-map">
            <iframe
              title="darman-mini"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7886.649927530049!2d75.00035076506873!3d32.408792175754016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391c1dc54452277b%3A0x63ad701605b99f57!2sHFC%20Darman!5e0!3m2!1sen!2s!4v1756883692009!5m2!1sen!2s"
              width="100%"
              height="150"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Islamabad Clinic */}
        <div className="clinic-card" onClick={() => setActiveMap("islamabad")}>
          <h3>Islamabad Clinic</h3>
          <p>Burma Town, Islamabad</p>
          <p>📞 +92 333 9876543</p>
          <div className="mini-map">
            <iframe
              title="islamabad-mini"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.544463487924!2d73.10685657401682!3d33.643051639228894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfeb0a5d4d186f%3A0xbb65f69f735644e4!2sAyan%20Hassan%20Dental%20Clinic%20and%20Implant%20Center!5e0!3m2!1sen!2s!4v1756882544263!5m2!1sen!2s"
              width="100%"
              height="150"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Popup Modal */}
      {activeMap && (
        <div className="popup-overlay">
          <div className="popup-box">
            <button className="close-btn" onClick={() => setActiveMap(null)}>
              ✖
            </button>
            {activeMap === "darman" ? (
              <iframe
                title="darman-full"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7886.649927530049!2d75.00035076506873!3d32.408792175754016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391c1dc54452277b%3A0x63ad701605b99f57!2sHFC%20Darman!5e0!3m2!1sen!2s!4v1756883692009!5m2!1sen!2s"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            ) : (
              <iframe
                title="islamabad-full"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.544463487924!2d73.10685657401682!3d33.643051639228894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfeb0a5d4d186f%3A0xbb65f69f735644e4!2sAyan%20Hassan%20Dental%20Clinic%20and%20Implant%20Center!5e0!3m2!1sen!2s!4v1756882544263!5m2!1sen!2s"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
