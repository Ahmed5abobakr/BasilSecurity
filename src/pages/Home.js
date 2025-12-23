// src/pages/Home.js
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ImageSlider from "../components/ImageSlider";
import "../App.css"; // تأكد أنه نفس الملف
import article1 from "../assets/article.jpg";
import { FaEnvelope } from "react-icons/fa";
import card1 from "../assets/smartHome.webp";
import card2 from "../assets/cctv.webp";
import card3 from "../assets/accessControl.webp";
import card4 from "../assets/fire.webp";
import card5 from "../assets/cyperSecurity.webp";
import card6 from "../assets/netWork.webp";
import card7 from "../assets/webApp.webp";
import card8 from "../assets/webApp.webp";
import card9 from "../assets/downCard1.webp";
import card10 from "../assets/downCard2.webp";
import video6 from "../assets/video6.mp4";

export default function Home() {
  const videoRef = useRef(null);

  useEffect(() => {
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

    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const cardTitles = [
    "Smart Home",
    "CCTV",
    "Access Control",
    "Fire and Safety Services",
    "Cyber Security",
    "Networking And Infrastructure",
    "Web Application"
  ];

  const cardDescs = [
    "We don’t just install — we invent. Advanced custom systems for smart homes.",
    "Our camera systems protect, observe, and secure your space.",
    "Connecting businesses and campuses with smart access control.",
    "FDNY-certified fire alarm solutions from design to inspection.",
    "Cybersecurity solutions to protect your data and infrastructure.",
    "Integrated IT network services from design to maintenance.",
    "Professional web development from design to launch."
  ];

  return (
    <section className="page home">
      <div className="container">
        {/* Image Slider */}
        <ImageSlider />

        {/* Article Section */}
        <div className="article-section fade-up">
          <div className="article-text">
            <h2>Professional Security Solutions</h2>
            <p>
At Basil Security, we believe safety is personal. Based in the heart of the Bronx at 1768 East Tremont Avenue, we proudly serve clients across New York and New Jersey — providing reliable, professional security solutions you can trust.

We proudly work with both businesses and homeowners (B2B and B2C), and we’re trusted subcontractors on major projects across the region. During our journey, we’ve been honored to collaborate with All Protective Security, Empire Security, Evolution Security, and LTC Systems, completing every project — from small installations to mega sites — on time or ahead of schedule.
              <br /><br />
            📍 Visit us: 1768 East Tremont Ave, Bronx, NY 10460
              <br />
            🌐  www.basilsecurity.com
              <br />
            📧  info@basilsecurity.com
            </p>
            <Link to="/blogs/security-solutions" className="btn primary">
              Read Article
            </Link>

            <div className="card-article">
              <h3>Call to ask any question:</h3>
              <div className="card-article-box">
                <FaEnvelope className="icon" />
                <span>info@BasilSecurity.com</span>
              </div>
            </div>
          </div>
          <div className="article-image">
            <img src={article1} alt="Address" />
          </div>
        </div>

        {/* Buttons under article */}
        <div className="home-buttons fade-up">
          <Link to="/services" className="btn primary">Read More</Link>
          <Link to="/about" className="btn secondary">About Us</Link>
        </div>

        {/* Cards Section */}
        <div className="cards-section fade-up">
          {[card1, card2, card3, card4, card5, card6, card7].map((img, idx) => (
            <div className="card" key={idx}>
              <img src={img} alt={cardTitles[idx]} />
              <h3>{cardTitles[idx]}</h3>
              <p>{cardDescs[idx]}</p>
            </div>
          ))}
        </div>

        {/* Video Section */}
        <section className="video-section fade-up" ref={videoRef}>
          <video autoPlay muted loop playsInline>
            <source src={video6} type="video/mp4" />
          </video>
          <div className="video-overlay">
            <h3>Smart Home Solutions</h3>
            <p>Control lighting, security, and energy with advanced smart home technology.</p>
          </div>
        </section>

{/* 3 Cards After Video */}
<div className="cards-section three fade-up">
  <div className="card card-right">
    <img src={card9} alt="Projects" />
    <h3>Our Latest Projects</h3>
    <p>Showcasing our best security installations and smart solutions.</p>
  </div>
  <div className="card card-center">
    
    <h3>Why Choose Basil Security</h3>
    <p>Reliable, professional, and trusted by thousands of clients.</p>
  </div>
  <div className="card card-right">
    <img src={card10} alt="Clients" />
    <h3>Trusted by Clients</h3>
    <p>Our clients rely on us for complete security and smart solutions.</p>
  </div>
</div>

      </div>
    </section>
  );
}
