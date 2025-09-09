import React from "react";
import "./Home.css";
import clinicImg from "../assets/clinic.jpg";
import patient1 from "../assets/patient1.jpg";
import patient2 from "../assets/patient2.jpg";
import patient3 from "../assets/patient3.jpg";
import patient4 from "../assets/patient4.jpg";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Welcome to Our Dental Clinic</h1>
          <p>Your smile is our priority. Book your appointment today!</p>
          <a href="/appointment" className="btn-primary">Book Appointment</a>
        </div>
        <div className="hero-image">
          <img src={clinicImg} alt="Dental Clinic" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="feature-grid">
          <div className="feature">
            <h3>🦷 Expert Care</h3>
            <p>Professional dental treatments with modern equipment.</p>
          </div>
          <div className="feature">
            <h3>⌛ Easy Booking</h3>
            <p>Book appointments online in just a few clicks.</p>
          </div>
          <div className="feature">
            <h3>📍 Convenient Location</h3>
            <p>Located in the heart of the city for easy access.</p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews">
        <h2>What Our Patients Say</h2>

        {/* Scrollable Container */}
        <div className="review-slider" id="reviewSlider">

          <div className="review">
            <img src={patient1} alt="Fahad Akram" className="reviewer-img" />
            <div className="reviewer-name">Fahad Akram</div>
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"The staff was very friendly and professional. Highly recommend!"</p>
          </div>

          <div className="review">
            <img src={patient2} alt="Manzoor Ahmed" className="reviewer-img" />
            <div className="reviewer-name">Manzoor Ahmed</div>
            <div className="stars">⭐⭐⭐⭐</div>
            <p>"Great service and quick appointment scheduling. Loved it!"</p>
          </div>

          <div className="review">
            <img src={patient3} alt="Tariq Ali" className="reviewer-img" />
            <div className="reviewer-name">Tariq Ali</div>
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Best dental clinic in town. My teeth feel amazing!"</p>
          </div>

          <div className="review">
            <img src={patient4} alt="Muhammad Shoaib" className="reviewer-img" />
            <div className="reviewer-name">Muhammad Shoaib</div>
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"The doctor explained everything clearly. Very satisfied."</p>
          </div>

        </div>

       
      </section>

      {/* About Us Section */}
      <section className="about">
        <h2>About Our Clinic</h2>
        <p>
          At <b>Ayyan Hassan Dental Clinic & Implant Center</b>, 
          we are dedicated to providing gentle, personalized dental care. 
          Our mission is to make every patient feel comfortable and leave with a confident smile.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Ayyan Hassan Dental Clinic & Implant Center. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
