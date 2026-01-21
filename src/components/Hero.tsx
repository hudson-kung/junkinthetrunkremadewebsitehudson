import React from 'react';
import heroImage from '../assets/hero-image.svg';

const Hero: React.FC = () => {
  const handleCallClick = () => {
    window.location.href = 'tel:650-732-9369';
  };

  const handleTextClick = () => {
    window.location.href = 'sms:650-732-9369';
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Removing Your Junks At The Comfort Of Your Own Home
          </h1>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={handleCallClick}>
              CALL TO BOOK A PICKUP
            </button>
            <button className="btn btn-secondary" onClick={handleTextClick}>
              TEXT TO BOOK A PICKUP
            </button>
          </div>
        </div>
        <div className="hero-illustration">
          <img 
            src={heroImage} 
            alt="Junk removal professionals loading items into truck" 
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
