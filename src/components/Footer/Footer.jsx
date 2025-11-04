import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Company Info Section */}
          <div className="footer-section">
            <h5 className="footer-title">Essence of Ramya</h5>
            <p className="footer-text">
              Your trusted destination for premium beauty products.
            </p>
          </div>

          {/* Quick Links Section */}
          <div className="footer-section">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#shipping">Shipping Info</a>
              </li>
              <li>
                <a href="#returns">Returns</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="footer-section">
            <h5 className="footer-title">Newsletter</h5>
            <p className="footer-text footer-newsletter-text">
              Subscribe for exclusive offers and updates
            </p>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Your email"
                className="newsletter-input"
              />
              <button className="newsletter-button">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="footer-bottom">
          <p>&copy; 2025 Essence of Ramya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
