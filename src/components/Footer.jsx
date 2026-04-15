import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/footer.css';

const Footer = ({ darkMode }) => {
  return (
    <footer className={`footer ${darkMode ? 'dark' : 'light'}`}>
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4 className="footer-title">FashionHub</h4>
            <p className="footer-description">
              Your destination for trendy fashion and style. Discover the latest collections for men, women, and shoes.
            </p>
           
          </div>

          <div className="footer-section">
            <h5 className="footer-subtitle">Quick Links</h5>
            <ul className="footer-links">
              <li><Link to="/men">Men</Link></li>
              <li><Link to="/women">Women</Link></li>
              <li><Link to="/shoes">Shoes</Link></li>
              <li><Link to="/coupons">Coupons</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h5 className="footer-subtitle">Customer Service</h5>
            <ul className="footer-links">
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/shipping">Shipping Info</Link></li>
              <li><Link to="/returns">Returns</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h5 className="footer-subtitle">Newsletter</h5>
            <p className="footer-description">Subscribe to get special offers and updates</p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="newsletter-input"
              />
              <button className="newsletter-btn">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
