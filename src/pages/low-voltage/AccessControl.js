import React from "react";
import { Link } from "react-router-dom";
import "./AccessControl.css"; // CSS موجود في نفس الفولدر

// import الصورة من assets

import fireImg from "./access-control-2.webp";
import fireBg from "./fire-alarm.jpg"; 

export default function AccessControl() {
  return (
    <>
      {/* 🔥 Parallax Title */}
      <section className="fire-hero2">
        <h1 className="fire-title">Access Control</h1>
      </section>

      {/* 🔽 Content Section */}
      <section className="fire-content container">
        <div className="fire-text">
          <h2>Access Control</h2>
          <p>
From small businesses to large campuses — we’ve got you secured.
We’ve already connected 12 schools across the Bronx under one smart software system to ensure our children’s safety every day.
Our access control solutions give you total command over every door and every entry, no matter the size of your site.
One system, full control, complete peace of mind.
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
