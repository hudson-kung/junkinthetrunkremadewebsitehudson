import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram } from 'react-icons/fa';
import '../styles/Contact.css';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-content">
        <h2>Contact Us</h2>
        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <a href="tel:5629225648">(562) 922-5648</a>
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
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
            <span className="social-icon">📘</span>
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
            <span className="social-icon">📷</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
