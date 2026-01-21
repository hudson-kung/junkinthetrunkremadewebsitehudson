import React from 'react';
import '../styles/Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer-section">
      <div className="footer-background">
        <div className="background-phone">562-922-5648</div>
        <div className="background-text">licensed and bonded</div>
      </div>
      <div className="footer-content">
        <div className="footer-container">
          <h2 className="footer-title">Contact Us</h2>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <a href="tel:5628222497">(562) 822-2497</a>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <a href="mailto:Dean@junkintrunk.net">Dean@junkintrunk.net</a>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>Southern California</span>
            </div>
          </div>
          <div className="social-media">
            <a href="https://www.facebook.com/people/Junk-In-The-Trunk-Demo-Clean-Out-Hauling/61552980207132/" target="_blank" rel="noopener noreferrer">
              <span className="social-icon">📘</span>
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <span className="social-icon">📷</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
