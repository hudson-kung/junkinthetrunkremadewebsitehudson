import React from 'react';

const HowItWorks: React.FC = () => {
  const handleGetStarted = () => {
    window.location.href = 'tel:650-732-9369';
  };

  const steps = [
    {
      icon: '📞',
      title: 'Call or Text Us',
      description: 'Reach out to schedule your junk removal appointment'
    },
    {
      icon: '🚚',
      title: 'We Pick Up',
      description: 'Our team arrives on time to remove your junk efficiently'
    },
    {
      icon: '💰',
      title: 'Fair Pricing',
      description: 'Get competitive rates with no hidden fees'
    },
    {
      icon: '✅',
      title: 'Job Done',
      description: 'We clean up the area, leaving your space junk-free'
    }
  ];

  return (
    <section className="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">HOW IT WORKS</h2>
          <p className="section-subtitle">Simple steps to get your junk removed quickly</p>
        </div>
        
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card" onClick={handleGetStarted}>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
        
        <div className="decorative-lines">
          <div className="dotted-line"></div>
          <div className="dotted-line"></div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
