
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>The Olive Table<span>.</span></h2>
          <p>
            Good food, warm moments, and beautiful memories.
            Experience delicious food made with love.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#menu">Our Menu</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>123 Food Street, New Delhi</p>
          <p>+91 98765 43210</p>
          <p>hello@olivetable.com</p>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 The Olive Table. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
