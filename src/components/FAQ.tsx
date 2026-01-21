import React, { useState } from 'react';
import '../styles/FAQ.css';

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What areas do you service?",
      answer: "We service the entire Bay Area including San Francisco, San Mateo County, Santa Clara County, and the East Bay. We're always expanding our service area, so if you don't see your location listed, just give us a call!"
    },
    {
      question: "How quickly can you schedule a pickup?",
      answer: "We offer same-day service in most cases. Call us by 10 AM for same-day pickup, or schedule in advance. Emergency services are also available."
    },
    {
      question: "What items do you NOT take?",
      answer: "We cannot accept hazardous materials like paint, chemicals, asbestos, or biological waste. We also don't take explosives, ammunition, or radioactive materials. Contact us if you have questions about specific items."
    },
    {
      question: "Do you provide free estimates?",
      answer: "Yes! We provide free, no-obligation estimates. Just give us a call or send photos of your items for an accurate quote."
    },
    {
      question: "Are you licensed and insured?",
      answer: "Absolutely! We are fully licensed, bonded, and insured for your peace of mind. All our team members are background-checked and professionally trained."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, credit cards, and digital payments. Payment is due upon completion of the job. We also offer financing for larger commercial projects."
    }
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">FREQUENTLY ASKED QUESTIONS</h2>
          <p className="section-subtitle">Find answers to common questions about our services</p>
        </div>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button 
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span className="faq-toggle">
                  {activeIndex === index ? '−' : '+'}
                </span>
                {faq.question}
              </button>
              <div className={`faq-answer ${activeIndex === index ? 'active' : ''}`}>
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
