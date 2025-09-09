import React from "react";
import "./About.css";
import doctor1 from "../assets/doctor1.jpg";
import doctor2 from "../assets/doctor2.jpg";

function About() {
  return (
    <div className="about">
      {/* Clinic Intro */}
      <section className="clinic-intro">
        <h1>About Our Clinic</h1>
        <p>
          At Ayyan Hassan Dental Clinic, we are committed to providing exceptional
          dental care with a focus on patient comfort and long-term oral health.
          Our team of expert dentists combines advanced technology with a
          compassionate approach to bring you the best dental experience.
        </p>
      </section>

      {/* Doctors Section */}
      <section className="doctors">
        <h2>Meet Our Dentists</h2>
        <div className="doctor-cards">
          <div className="doctor-card">
            <img
              src={doctor1}
              alt="Dr. Suleman"
            />
            <h3>Dr. Suleman Sulehri</h3>
            <p>Specialist in Cosmetic Dentistry</p>
            <p className="location">📍 Darmān Clinic</p>
          </div>
          <div className="doctor-card">
            <img
              src={doctor2}
              alt="Dr. Rizwan"
            />
            <h3>Dr. Rizwan Aslam</h3>
            <p>Expert in Orthodontics & Implants</p>
            <p className="location">📍 Islamabad Clinic</p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission">
        <h2>Our Mission</h2>
        <p>
          To provide high-quality dental care with a patient-first approach,
          making modern dentistry accessible in both Darmān and Islamabad. Our
          mission is to help our patients achieve healthy, confident smiles
          through trust, expertise, and compassion.
        </p>
      </section>
    </div>
  );
}

export default About;
