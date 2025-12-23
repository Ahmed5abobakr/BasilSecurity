import React from "react";
import { Link } from "react-router-dom";
import "./FireAlarm.css"; // CSS موجود في نفس الفولدر

// import الصورة من assets

import fireImg from "./fire-alarm.webp";
import fireBg from "./fire-alarm.jpg"; 

export default function FireAlarm() {
  return (
    <>
      {/* 🔥 Parallax Title */}
      <section className="fire-hero5">
        <h1 className="fire-title">Fire System</h1>
      </section>

      {/* 🔽 Content Section */}
      <section className="fire-content container">
        <div className="fire-text">
          <h2>Fire Alarm Design</h2>
          <p>
            We provide professional fire alarm system design following
            international standards. Our solutions ensure maximum safety,
            early detection, and reliable performance for all types of
            facilities.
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
