import React from 'react';

const BottomSection: React.FC = () => {
  const handleContactUs = () => {
    window.location.href = 'tel:650-732-9369';
  };

  return (
    <section className="bottom-section">
      <div className="container">
        <h2 className="bottom-title">
          Professional Junk Removal Services You Can Trust
        </h2>
        <div className="bottom-content">
          <p className="bottom-text">
            At Quick N Quality Junk Removal, we pride ourselves on providing fast, reliable, and affordable junk removal services for residential and commercial properties. Our experienced team handles everything from single-item pickups to full property cleanouts, ensuring your space is left clean and clutter-free.
          </p>
          <p className="bottom-text">
            Whether you're renovating, moving, or simply need to clear out unwanted items, we're here to help. Contact us today for a free quote and experience the difference our professional service can make. Let us handle the heavy lifting so you don't have to!
          </p>
          <div className="bottom-cta">
            <button className="btn btn-light" onClick={handleContactUs}>
              Get Your Free Quote Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BottomSection;
