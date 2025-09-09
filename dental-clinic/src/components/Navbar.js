import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import logo from "../assets/logo.jpg";

export default function Navbar() {
  const [menuActive, setMenuActive] = useState(false);
  const navRef = useRef();

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuActive(false);
      }
    };

    if (menuActive) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuActive]);

  return (
    <>
      {/* Overlay */}
      <div className={`overlay ${menuActive ? "active" : ""}`}></div>

      <nav className="navbar" ref={navRef}>
        {/* Logo + Clinic Name */}
        <div className="logo-section">
            <img src={logo} alt="Clinic Logo" className="clinic-logo" />
          <div className="clinic-name">
            <span className="clinic-main">AYYAN HASSAN</span>
            <br />
            <span className="clinic-sub">Dental Clinic & Implant Center</span>
          </div>
        </div>

        {/* Nav Links */}
        <ul className={`nav-links ${menuActive ? "active" : ""}`}>
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/blog">Blog</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/appointment" className="appointment-btn">Book Now</a></li>
        </ul>

        {/* Hamburger */}
        <div
          className={`menu-toggle ${menuActive ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
    </>
  );
}
