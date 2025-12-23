// src/components/Navbar.js
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/basilsecurity-logo_transparent-s.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        {/* Logo */}
        <img src={logo} alt="Basil Security" className="logo" />

        {/* Hamburger */}
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Links */}
        <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
          <li>
            <NavLink to="/" end onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
          </li>

          {/* Dropdown */}
          <li className="dropdown">
            <span className="dropdown-title">Low Voltage</span>

            <ul className="dropdown-menu">
              <li>
                <NavLink to="/low-voltage/cctv" onClick={() => setMenuOpen(false)}>
                  CCTV Systems
                </NavLink>
              </li>
              <li>
                <NavLink to="/low-voltage/access-control" onClick={() => setMenuOpen(false)}>
                  Access Control
                </NavLink>
              </li>
              <li>
                <NavLink to="/low-voltage/fire-alarm" onClick={() => setMenuOpen(false)}>
                  Fire Alarm
                </NavLink>
              </li>
              <li>
                <NavLink to="/low-voltage/cyber-security" onClick={() => setMenuOpen(false)}>
                  Cyber Security
                </NavLink>
              </li>
              <li>
                <NavLink to="/low-voltage/smart-home" onClick={() => setMenuOpen(false)}>
                  Smart Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/low-voltage/it-solution" onClick={() => setMenuOpen(false)}>
                  IT Solution
                </NavLink>
              </li>
            </ul>
          </li>

          <li>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>
              About Us
            </NavLink>
          </li>

          <li>
            <NavLink to="/blogs" onClick={() => setMenuOpen(false)}>
              Blogs
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
              Contact Us
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
