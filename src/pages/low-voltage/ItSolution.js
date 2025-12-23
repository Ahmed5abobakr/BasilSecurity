import React from "react";
import { Link } from "react-router-dom";
import "./ItSolution.css"; // CSS موجود في نفس الفولدر

// import الصورة من assets

import fireImg from "./It-Solutions-1.jpg";
import fireBg from "./fire-alarm.jpg"; 

export default function ItSolution() {
  return (
    <>
      {/* 🔥 Parallax Title */}
      <section className="fire-hero6">
        <h1 className="fire-title">Network and infrastructure</h1>
      </section>

      {/* 🔽 Content Section */}
      <section className="fire-content container">
        <div className="fire-text">
          <h2>Network and infrastructure</h2>
          <p>
We provide integrated services for establishing and managing IT network infrastructure, from design to maintenance and ongoing support.

We guarantee our customers stable, secure, and high-performance communications by installing and configuring servers, routers, storage, and connectivity solutions.

Our goal is to build a reliable and scalable technology system that represents a strong foundation for your business growth and continuity of operations.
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
