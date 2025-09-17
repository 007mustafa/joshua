import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section */}
        <div className="footer-left">
          <h3 className="footer-title">Digital Art Gallery</h3>
          <p className="footer-text">
            Creating innovative digital artwork that pushes creative boundaries.
          </p>
        </div>

        {/* Right Section */}
        <div className="footer-right">
          {/* Quick Links */}
          <div className="footer-links">
            <a href="#gallery" className="footer-link">Gallery</a>
            <a href="#about" className="footer-link">About</a>
            <a href="#contact" className="footer-link">Contact</a>
          </div>

          {/* Social Links */}
          <div className="footer-social">
            <a href="#" className="social-link" title="Facebook">F</a>
            <a href="#" className="social-link" title="Twitter">T</a>
            <a href="#" className="social-link" title="Instagram">IG</a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        © 2024 <span className="highlight">Digital Art Gallery</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;