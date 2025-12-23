import React from "react";
import { Link } from "react-router-dom";
import "./CyberSecurty.css"; // CSS موجود في نفس الفولدر

// import الصورة من assets

import fireImg from "./cyber-security-1.webp";
import fireBg from "./fire-alarm.jpg"; 

export default function CyberSecurty() {
  return (
    <>
      {/* 🔥 Parallax Title */}
      <section className="fire-hero4">
        <h1 className="fire-title">Cyber security</h1>
      </section>

      {/* 🔽 Content Section */}
      <section className="fire-content container">
        <div className="fire-text">
          <h2>Cyber security</h2>
          <p>
We provide comprehensive cybersecurity solutions to protect your digital assets, sensitive data, and infrastructure from any cyber threats.

We work to reduce the risk of attacks and prevent unauthorized access, by applying the latest defense technologies and protocols.

Our goal is to ensure that your business continues in complete security and build a reliable firewall for your digital environment.
          </p>

          <Link to="/contact" className="btn primary">
            Contact Us
          </Link>
        </div>

        <div className="fire-image">
          <img src={fireImg} alt="Fire Alarm System" />
        </div>
      </section>
    </>
  );
}
