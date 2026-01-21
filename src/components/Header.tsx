import React from 'react';

const Header: React.FC = () => {
  const handleContactClick = () => {
    window.location.href = 'tel:650-732-9369';
  };

  const handleNavClick = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <div className="logo-icon">
            <div className="truck-icon">🚛</div>
          </div>
          <div className="logo-text">
            <span className="logo-main">QUICK N QUALITY</span>
            <span className="logo-sub">JUNK REMOVAL</span>
          </div>
        </div>
        
        <nav className="nav">
          <a href="#home" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>Home</a>
          <a href="#services" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('services'); }}>Our Services</a>
          <a href="#areas" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('areas'); }}>Service Areas</a>
          <a href="#reviews" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('reviews'); }}>Reviews</a>
          <a href="#faq" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('faq'); }}>FAQ</a>
          <a href="#blog" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('blog'); }}>Blog</a>
          <a href="#contact-bottom" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('contact-bottom'); }}>Contact Us</a>
        </nav>
        
        <div className="contact-info">
          <div className="phone-info">
            <span className="whatsapp-icon">📱</span>
            <span className="phone">650-732-9369</span>
          </div>
          <button className="contact-btn" onClick={handleContactClick}>Contact Us</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
