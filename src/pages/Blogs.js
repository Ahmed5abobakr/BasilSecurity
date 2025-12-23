// src/pages/Blogs.js
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import blogsData from "../data/blogsData";
import "./Blogs.css";

export default function Blogs() {

  useEffect(() => {
    const cards = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target); // animation مرة واحدة
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="page blogs">
      <div className="container">
        <h2 className="blogs-title">Our Blogs</h2>

        <div className="blogs-grid">
          {blogsData.map((blog) => (
            <Link
              to={blog.path}
              key={blog.id}
              className="blog-card fade-in"
            >
              <img src={blog.image} alt={blog.title} />
              <div className="blog-content">
                <h3>{blog.title}</h3>
                <p>{blog.excerpt}</p>
                <span className="read-more">Read More </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
