import React, { useEffect } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

import "./Footer.css";

export default function Footer() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <footer className="footer">
      <div className="container">

        {/* Contact Header */}
        <div className="cardHeader fade-up">Contact Us</div>

        {/* Contact Cards */}
        <div className="contact-cards fade-up">
          <div className="card">
            <FaMapMarkerAlt className="icon" />
            <span>1768 East Tremont Ave, Bronx, NY 10460</span>
          </div>

          <div className="card">
            <FaPhoneAlt className="icon" />
            <span>(+1) 929 454 6002</span>
          </div>

          <div className="card">
            <FaEnvelope className="icon" />
            <span>info@BasilSecurity.com</span>
          </div>
        </div>

        {/* Map + Form */}
        <div className="map-form fade-up">
          <div className="map">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=1768%20East%20Tremont%20Ave,%20Bronx,%20NY%2010460&output=embed"
              loading="lazy"
            ></iframe>
          </div>

          <form className="contact-form">
            <div className="row">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
            </div>

            <div className="row">
              <input type="email" placeholder="Email Address" />
              <input type="text" placeholder="Subject" />
            </div>

            <textarea placeholder="Your Message"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom fade-up">
          <div className="about">
            <p>
              At Basil Security, we believe safety is personal. <br />
              Based in the heart of the Bronx at 1768 East Tremont Avenue.
            </p>

            <div className="social">
              <FaFacebookF />
              <FaInstagram />
              <FaTwitter />
            </div>
          </div>

          <div className="links">
            <h4>Low Voltage</h4>
            <ul>
              <li>CCTV</li>
              <li>Fire Alarm System</li>
              <li>Access Control</li>
              <li>Smart Home</li>
            </ul>
          </div>

          <div className="links">
            <h4>IT Solution</h4>
            <ul>
              <li>Network & Infrastructure</li>
              <li>Cyber Security</li>
              <li>Web Application</li>
            </ul>
          </div>

          <div className="links">
            <h4>Company</h4>
            <ul>
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Blogs</li>
            </ul>
          </div>
        </div>

        <div className="footerDetail fade-up">
          Copyright © BasilSecurity | Powered by Kareem Abdel Ghani
        </div>

      </div>
    </footer>
  );
}
