import React, { useState } from "react";
import "./Services.css";
import img1 from "../assets/services/img-1.jpeg";
import img2 from "../assets/services/img-2.jpeg";
import img3 from "../assets/services/img-3.jpg";
import img4 from "../assets/services/img-4.jpeg";
import img5 from "../assets/services/img-5.jpg";
import img6 from "../assets/services/img-6.jpeg";
import img7 from "../assets/services/img-7.jpeg";
import img8 from "../assets/services/img-8.jpg";
import img9 from "../assets/services/img-9.jpg";
import img10 from "../assets/services/img-10.jpeg";

function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      title: "Teeth Cleaning & Scaling",
      description:
        "Professional cleaning to remove plaque, tartar, and stains for a healthy smile.",
      details:
        "Teeth cleaning and scaling help prevent cavities, gum disease, and bad breath. It is recommended every 6 months to maintain strong oral hygiene and overall dental health.",
      image: img1,
    },
    {
      title: "Braces & Orthodontics",
      description:
        "Straighten your teeth with modern braces and aligners for all ages.",
      details:
        "Orthodontic treatments correct misaligned teeth and jaw positions. Options include traditional metal braces, ceramic braces, and invisible aligners for a discreet smile correction.",
      image: img2,
    },
    {
      title: "Dental Implants",
      description:
        "Replace missing teeth with permanent, natural-looking implants.",
      details:
        "Dental implants act as artificial tooth roots made of titanium. They provide a strong foundation for crowns and bridges, offering long-lasting comfort and natural appearance.",
      image: img3,
    },
    {
      title: "Root Canal Treatment",
      description:
        "Save damaged or infected teeth with painless root canal procedures.",
      details:
        "Root canal treatment removes infected pulp tissue, disinfects the tooth, and seals it with a filling or crown. It relieves pain and preserves your natural tooth structure.",
      image: img4,
    },
    {
      title: "Cosmetic Dentistry",
      description:
        "Whitening, veneers, and smile makeovers for a confident appearance.",
      details:
        "Cosmetic dentistry enhances the appearance of teeth and gums. Treatments include teeth whitening, dental veneers, bonding, and smile design for aesthetic improvements.",
      image: img5,
    },
    {
      title: "Emergency Dental Care",
      description:
        "Immediate care for dental pain, injuries, or urgent issues.",
      details:
        "We handle dental emergencies such as severe toothaches, broken teeth, knocked-out teeth, and oral injuries. Quick intervention prevents further complications.",
      image: img6,
    },
    {
      title: "Pediatric Dentistry",
      description: "Specialized care for children’s dental health and comfort.",
      details:
        "Our pediatric specialists focus on preventive care, cavity treatment, fluoride applications, and teaching children healthy dental habits in a fun and friendly environment.",
      image: img7,
    },
    {
      title: "Wisdom Teeth Removal",
      description:
        "Safe extraction of problematic wisdom teeth with minimal discomfort.",
      details:
        "Wisdom teeth often cause crowding, pain, or infections if not removed. Our dentists perform safe extractions using modern techniques for faster recovery.",
      image: img8,
    },
    {
      title: "Gum Disease Treatment",
      description:
        "Advanced treatment to stop gum disease and restore oral health.",
      details:
        "Treatments include deep cleaning, laser therapy, and medication for gingivitis and periodontitis. Early treatment helps prevent tooth loss and bone damage.",
      image: img9,
    },
    {
      title: "Crowns & Bridges",
      description:
        "Durable crowns and bridges to restore function and aesthetics.",
      details:
        "Crowns cover damaged teeth to restore strength and appearance. Bridges replace missing teeth by anchoring artificial teeth to adjacent natural teeth.",
      image: img10,
    },
  ];

  return (
    <div className="services">
      <h1>Our Dental Services</h1>
      <p className="intro">
        We provide a wide range of dental treatments to ensure healthy,
        confident smiles.
      </p>

      <div className="service-cards">
        {services.map((service, index) => (
          <div
            className="service-card"
            key={index}
            onClick={() => setSelectedService(service)}
          >
            <img
              src={service.image}
              alt={service.title}
              className="service-img"
            />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>

      {/* Modal for details */}
      {selectedService && (
        <div className="service-modal">
          <div className="service-modal-content">
            <span
              className="close-btn"
              onClick={() => setSelectedService(null)}
            >
              &times;
            </span>
            <img
              src={selectedService.image}
              alt={selectedService.title}
              className="service-modal-img"
            />
            <h2>{selectedService.title}</h2>
            <p>{selectedService.description}</p>
            <p>
              <strong>Details:</strong> {selectedService.details}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Services;
