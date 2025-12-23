import React from "react";
import { Link } from "react-router-dom";
import "./Cctv.css"; // CSS موجود في نفس الفولدر

// import الصورة من assets

import fireImg from "./cctv-left.webp";
import fireBg from "./fire-alarm.jpg"; 

export default function Cctv() {
  return (
    <>
      {/* 🔥 Parallax Title */}
      <section className="fire-hero3">
        <h1 className="fire-title">CCTV</h1>
      </section>

      {/* 🔽 Content Section */}
      <section className="fire-content container">
        <div className="fire-text">
          <h2>CCTV</h2>
          <p>
Our camera systems don’t just record — they protect, observe, and join you in your journey.
From 8-camera setups to 133-camera projects, and even  12-campus security networks across New York,
we’ve built systems that watch over every moment that matters.
Because when safety becomes personal, your cameras aren’t just equipment —
they’re your companion for peace of mind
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
