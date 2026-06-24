"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
  {
    rating: 5,
    quote: "Nexora Digital transformed our digital presence completely. Their strategic approach to SEO and content marketing resulted in a 300% increase in organic traffic within just 6 months. Truly a partner in growth.",
    author: "Director",
    title: "Head of Digital Operations",
    company: "TechFlow Solutions",
    industry: "Tech Solutions"
  },
  {
    rating: 5,
    quote: "The team's creativity and technical expertise are unmatched. They delivered a website that not only looks stunning but performs exceptionally well. Our conversion rates have doubled since the launch.",
    author: "VP of Marketing",
    title: "Ecommerce & Growth Lead",
    company: "D2C Brand Group",
    industry: "E-commerce"
  },
  {
    rating: 5,
    quote: "We've worked with several agencies, but Nexora Digital stands out for their transparency and results-driven mindset. Their PPC campaigns have given us the highest ROI we've ever seen.",
    author: "Founder",
    title: "Managing Director",
    company: "Global Retail Inc.",
    industry: "Retail Marketing"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="testimonials-section">
      <div className="container">
        
        <div className="testimonials-header">
          <span className="test-tag">TESTIMONIALS</span>
          <h2 className="section-title">What Clients Say About Working With Us</h2>
        </div>

        {/* Carousel Slider */}
        <div className="carousel-wrapper">
          <div className="carousel-card glass-card">
            
            <div className="card-top">
              <div className="stars-row">
                {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="star-icon" />
                ))}
              </div>
              <span className="industry-badge">{reviews[activeIndex].industry}</span>
            </div>

            <div className="card-body">
              <Quote className="quote-icon" />
              <p className="testimonial-text">
                "{reviews[activeIndex].quote}"
              </p>
            </div>

            <div className="card-footer">
              <div className="author-info">
                <span className="author-name">{reviews[activeIndex].author}</span>
                <span className="author-details">
                  {reviews[activeIndex].title}, <strong>{reviews[activeIndex].company}</strong>
                </span>
              </div>
            </div>

          </div>

          {/* Navigation Controls */}
          <div className="carousel-nav">
            <button className="nav-btn prev" onClick={handlePrev} title="Previous Testimonial">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="dots-row">
              {reviews.map((_, idx) => (
                <span 
                  key={idx} 
                  className={`dot-indicator ${idx === activeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                ></span>
              ))}
            </div>
            <button className="nav-btn next" onClick={handleNext} title="Next Testimonial">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Brand partners logos summary */}
        <div className="brands-summary-grid">
          <div className="brand-logo-item">Zenith</div>
          <div className="brand-logo-item">Stratos</div>
          <div className="brand-logo-item">Prism Colors</div>
          <div className="brand-logo-item">Vitality</div>
          <div className="brand-logo-item">Chronex</div>
          <div className="brand-logo-item">Crestwood</div>
        </div>

      </div>
    </section>
  );
}
