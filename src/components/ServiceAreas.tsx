import React from 'react';

const ServiceAreas: React.FC = () => {
  const areas = [
    {
      city: 'San Francisco',
      neighborhoods: ['Downtown', 'Mission District', 'Sunset', 'Richmond', 'Nob Hill']
    },
    {
      city: 'San Mateo County',
      neighborhoods: ['Redwood City', 'San Mateo', 'Foster City', 'Belmont', 'Millbrae']
    },
    {
      city: 'Santa Clara County',
      neighborhoods: ['Palo Alto', 'Mountain View', 'Sunnyvale', 'Santa Clara', 'San Jose']
    },
    {
      city: 'East Bay',
      neighborhoods: ['Oakland', 'Berkeley', 'Fremont', 'Hayward', 'Union City']
    }
  ];

  return (
    <section className="service-areas">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">SERVICE AREAS</h2>
          <p className="section-subtitle">We serve the entire Bay Area and surrounding communities</p>
        </div>
        
        <div className="areas-grid">
          {areas.map((area, index) => (
            <div key={index} className="area-card">
              <h3 className="area-city">{area.city}</h3>
              <ul className="neighborhoods-list">
                {area.neighborhoods.map((neighborhood, idx) => (
                  <li key={idx}>{neighborhood}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="areas-cta">
          <p className="areas-text">Don't see your area listed? Give us a call - we're always expanding our service area!</p>
          <button className="btn btn-primary" onClick={() => window.location.href = 'tel:650-732-9369'}>
            Check Your Area
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
