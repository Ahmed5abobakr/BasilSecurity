import React from "react";
import { Link } from "react-router-dom";
import "../components/uso.css";

import card1 from "../assets/article.jpg";
import card2 from "../assets/smart-home-3.webp";
import article1 from "../assets/article.jpg";
import { FaEnvelope } from "react-icons/fa";

import card3 from "../assets/accessControl.webp";
import card4 from "../assets/fire.webp";
import card5 from "../assets/cyperSecurity.webp";
import card6 from "../assets/netWork.webp";
import card7 from "../assets/webApp.webp";
import card8 from "../assets/webApp.webp";
import card9 from "../assets/downCard1.webp";
import card10 from "../assets/downCard2.webp";
import video6 from "../assets/video6.mp4";

export default function AboutUs() {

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
    <section className="page about">
      <div className="container">
        <h1 className="page-title">Welcome to Basil Security Corp</h1>

        <p className="page-desc">
          Basil Security is a leading company in low-voltage and security
          solutions, delivering reliable systems with high quality standards.
        </p>
      </div>
        <div className="articles-section">
          <div className="articles-text">
            <h2>Welcome to Basil Security Corp !</h2>

            <div className="articles-content">
              <p>
At Basil Security, we believe safety is personal. Based in the heart of the Bronx at 1768 East Tremont Avenue, we proudly serve clients across New York and New Jersey — providing reliable, professional security solutions you can trust.

We proudly work with both businesses and homeowners (B2B and B2C), and we’re trusted subcontractors on major projects across the region. During our journey, we’ve been honored to collaborate with All Protective Security, Empire Security, Evolution Security, and LTC Systems, completing every project — from small installations to mega sites — on time or ahead of schedule.

With thousands of successful projects, our experience spans from private homes and retail stores to massive warehouses and multi-campus school networks protecting our children. We’ve secured them from fire, protected them with advanced cameras, and made life smarter through custom automation and the latest burglar alarm systems.

At Basil Security, every client becomes part of our family —
and family means your safety is our promise.

📍 Visit us: 1768 East Tremont Ave, Bronx, NY 10460

🌐  www.basilsecurity.com

📧  info@basilsecurity.com
              </p>

              <div className="articles-images">
                <img src={card1} alt="Security System" />
                <img src={card2} alt="Smart Home" />
              </div>
            </div>

            <Link to="/blogs/security-solutions" className="btn primary">
              Read Article
            </Link>
          </div>
        </div>

              {/* Cards Section */}
        <div className="cards-section bottom-cards fade-up">

          {[ card3, card4, card5, card6, card7].map((img, idx) => (
            <div className="card" key={idx}>
              <img src={img} alt={cardTitles[idx]} />
              <h3>{cardTitles[idx]}</h3>
              <p>{cardDescs[idx]}</p>
            </div>
          ))}
        </div>
      


      <section className="bottom-cards-section">
  <div className="bottom-cards">
        <div className="bottom-card right">
          <img src={card9} alt="Projects" />
          <h3>Our Latest Projects</h3>
          <p>Showcasing our best security installations and smart solutions.</p>
        </div>
        <div className="bottom-card center">
          
          <h3>Why Choose Basil Security</h3>
          <p>Reliable, professional, and trusted by thousands of clients.</p>
        </div>
        <div className="bottom-card right">
          <img src={card10} alt="Clients" />
          <h3>Trusted by Clients</h3>
          <p>Our clients rely on us for complete security and smart solutions.</p>
        </div>
        </div>
</section>
    </section>
  );
}
