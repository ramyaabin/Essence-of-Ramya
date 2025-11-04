import React, { useState } from "react";
import "./Navbar.css";
import { ShoppingCart, Menu, X } from "lucide-react";

const Navbar = ({ cartItems, setCurrentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Toggle mobile menu visibility
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          {/* Logo Section */}
          <div className="navbar-logo">
            <h1>✨ Essence of Ramya </h1>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="navbar-links">
            <a href="#home" onClick={() => setCurrentPage("home")}>
              Home
            </a>
            <a href="#products" onClick={() => setCurrentPage("products")}>
              Products
            </a>
            <a href="#about" onClick={() => setCurrentPage("about")}>
              About
            </a>
            <a href="#contact" onClick={() => setCurrentPage("contact")}>
              Contact
            </a>
          </nav>

          {/* Cart and Mobile Menu Icons */}
          <div className="navbar-actions">
            <button
              className="cart-button"
              onClick={() => setCurrentPage("cart")}
            >
              <ShoppingCart className="icon" />
              {/* Display cart item count */}
              {cartItems.length > 0 && (
                <span className="cart-badge">{cartItems.length}</span>
              )}
            </button>

            {/* Mobile menu toggle button */}
            <button className="mobile-menu-button" onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? (
                <X className="icon" />
              ) : (
                <Menu className="icon" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <nav className="mobile-nav">
            <a href="#home" onClick={() => setCurrentPage("home")}>
              Home
            </a>
            <a href="#products" onClick={() => setCurrentPage("products")}>
              Products
            </a>
            <a href="#about" onClick={() => setCurrentPage("about")}>
              About
            </a>
            <a href="#contact" onClick={() => setCurrentPage("contact")}>
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
