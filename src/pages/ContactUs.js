// src/pages/ContactUs.js
import React, { useEffect } from "react";
import "./ContactUs.css";
import logo1 from "../assets/contact1.png";
import logo2 from "../assets/contact2.png";
import logo3 from "../assets/contact3.png";
export default function ContactUs() {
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
    <section className="contact-page">
      <div className="container">

        <h2 className="fade-up">Contact Us</h2>
        <p className="subtitle fade-up">
          Send us a message or call our office.
        </p>

        {/* Contact Cards */}
        <div className="contact-cards fade-up">
          <div className="contact-card">
            <img src={logo1} alt="Address" />
            <h3>Address</h3>
            <p>Cairo, Egypt</p>
          </div>

          <div className="contact-card">
            <img src={logo2} alt="Phone" />
            <h3>Phone</h3>
            <p>+20 100 000 0000</p>
          </div>

          <div className="contact-card">
            <img src={logo3} alt="Email" />
            <h3>Email</h3>
            <p>info@basilsecurity.com</p>
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form fade-up">
          <div className="row">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
          </div>

          <textarea placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>

      </div>
    </section>
  );
}
