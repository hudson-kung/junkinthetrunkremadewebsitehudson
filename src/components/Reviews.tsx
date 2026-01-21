import React, { useState, useEffect } from 'react';

const Reviews: React.FC = () => {
  const [offset, setOffset] = useState(0);
  
  const reviews = [
    {
      name: "Sarah Johnson",
      rating: 5,
      service: "Full House Cleanout",
      comment: "Quick N Quality made our move so much easier! They arrived on time, worked efficiently.",
      date: "2 weeks ago"
    },
    {
      name: "Michael Chen",
      rating: 5,
      service: "Office Cleanout",
      comment: "Outstanding service for our business relocation. Very reasonable pricing!",
      date: "1 month ago"
    },
    {
      name: "Emily Rodriguez",
      rating: 5,
      service: "Yard Debris Removal",
      comment: "Amazing job cleaning up our backyard after the storm. Great value!",
      date: "3 weeks ago"
    },
    {
      name: "David Thompson",
      rating: 5,
      service: "Appliance Removal",
      comment: "Needed to get rid of old appliances quickly. Same day service!",
      date: "1 week ago"
    },
    {
      name: "Lisa Martinez",
      rating: 5,
      service: "Construction Debris",
      comment: "After our kitchen renovation, they cleaned everything up perfectly.",
      date: "2 months ago"
    },
    {
      name: "Robert Wilson",
      rating: 5,
      service: "Estate Cleanout",
      comment: "Compassionate and professional during a difficult time.",
      date: "1 month ago"
    },
    {
      name: "Jennifer Lee",
      rating: 5,
      service: "Furniture Removal",
      comment: "Got rid of old furniture before our new pieces arrived.",
      date: "2 weeks ago"
    },
    {
      name: "Thomas Anderson",
      rating: 5,
      service: "Garage Cleanout",
      comment: "My garage was overflowing. They transformed it in hours!",
      date: "3 weeks ago"
    }
  ];

  // Duplicate reviews for seamless looping
  const duplicatedReviews = [...reviews, ...reviews];

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prevOffset) => prevOffset - 1);
    }, 50); // Move every 50ms for smooth animation

    return () => clearInterval(interval);
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : 'empty'}`}>
        ★
      </span>
    ));
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <section className="reviews">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">CUSTOMER REVIEWS</h2>
          <p className="section-subtitle">What our customers are saying about our service</p>
        </div>

        <div className="conveyor-container">
          <div className="conveyor-wrapper">
            <div 
              className="conveyor-track"
              style={{ transform: `translateX(${offset}px)` }}
            >
              {duplicatedReviews.map((review, index) => (
                <div key={index} className="review-square">
                  <div className="square-avatar">
                    {getInitials(review.name)}
                  </div>
                  <div className="square-name">{review.name}</div>
                  <div className="square-rating">
                    {renderStars(review.rating)}
                  </div>
                  <div className="square-service">{review.service}</div>
                  <div className="square-comment">"{review.comment}"</div>
                  <div className="square-date">{review.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="reviews-summary">
          <div className="summary-item">
            <div className="summary-number">4.9</div>
            <div className="summary-label">Average Rating</div>
            <div className="summary-stars">
              {renderStars(5)}
            </div>
          </div>
          <div className="summary-item">
            <div className="summary-number">2000+</div>
            <div className="summary-label">Happy Customers</div>
          </div>
          <div className="summary-item">
            <div className="summary-number">99%</div>
            <div className="summary-label">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
