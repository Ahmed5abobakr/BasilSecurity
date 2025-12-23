import React from "react";
import { Link } from "react-router-dom";
import "./SmartHome.css"; // CSS موجود في نفس الفولدر

// import الصورة من assets

import fireImg from "./smart-home-1-1.webp";
import fireBg from "./fire-alarm.jpg"; 

export default function SmartHome() {
  return (
    <>
      {/* 🔥 Parallax Title */}
      <section className="fire-hero1">
        <h1 className="fire-title">Smart Home</h1>
      </section>

      {/* 🔽 Content Section */}
      <section className="fire-content container">
        <div className="fire-text">
          <h2>Smart Home</h2>
          <p>
We don’t just install — we invent.
From simple smart home setups to advanced custom systems, we build technology that fits your world.
One of our proudest projects? A smart medication system that uses fingerprint access and weight sensors to track every dose — sending instant notifications when someone opens the fridge or removes a drug.
Whether you want a connected home or a fully engineered custom solution,
we tailor innovation for you — from comfort to control, from simple to genius.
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
