import React, { useState, useEffect, useRef } from "react";
import "./imageSlider.css";

import slide1 from "../assets/cctv-system.webp";
import slide2 from "../assets/It-Solutions.jpg";
import slide3 from "../assets/fire8.webp";
import slide4 from "../assets/Smart-Home.jpg";

const slides = [
  {
    image: slide1,
    title: "CCTV",
    description:
      "Our camera systems don’t just record — they protect, observe, and join you in your journey. From 8-camera setups to 133-camera projects and multi-campus networks across New York.",
  },
  {
    image: slide2,
    title: "Access Control",
    description:
      "From small businesses to large campuses — full control over every door, every entry, and every location through one smart system.",
  },
  {
    image: slide3,
    title: "Fire & Safety Services",
    description:
      "FDNY-certified fire alarm installation, troubleshooting, and upgrades. From blueprint approval to final inspection — we handle everything.",
  },
  {
    image: slide4,
    title: "Smart Home",
    description:
      "From simple smart home setups to advanced custom systems, we build technology that fits your lifestyle and protects what matters.",
  },
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const sliderRef = useRef(null);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  /* 🔹 Auto Slide every 3 seconds */
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  /* 🔹 Smooth appear on scroll */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      },
      { threshold: 0.3 }
    );

    if (sliderRef.current) observer.observe(sliderRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="image-slider" ref={sliderRef}>
      <img
        src={slides[current].image}
        alt={slides[current].title}
        className="slider-image"
      />

      {/* Overlay */}
      <div className="slider-overlay">
        <div className="slider-content">
          <h2>{slides[current].title}</h2>
          <p>{slides[current].description}</p>
        </div>
      </div>

      {/* Buttons */}
      <button className="slider-btn prev" onClick={prevSlide}>
        ❮
      </button>
      <button className="slider-btn next" onClick={nextSlide}>
        ❯
      </button>
    </section>
  );
}
