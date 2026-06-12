"use client";

import { useState, useEffect, useRef } from "react";
import { Send, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    requirement: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const brandRef = useRef(null);
  const [brandVisible, setBrandVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBrandVisible(true);
        } else {
          setBrandVisible(false);
        }
      },
      { threshold: 0.05 }
    );

    if (brandRef.current) {
      observer.observe(brandRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({
        name: "",
        email: "",
        phone: "",
        company: "",
        budget: "",
        requirement: ""
      });
    }, 3000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="converging-logo-bg">
        <svg viewBox="0 0 100 100" fill="none" className="converging-svg">
          <path d="M50 15 C30 15, 15 30, 15 50 C15 70, 30 85, 50 85 C70 85, 85 70, 85 50" stroke="rgba(243, 8, 8, 0.04)" strokeWidth="0.5" strokeDasharray="2 2" />
          <path d="M48 25 L48 75 M35 40 L65 40 M35 60 L55 60" stroke="rgba(243, 8, 8, 0.05)" strokeWidth="1" strokeDasharray="1 1" />
        </svg>
      </div>

      <div className="container">
        <div className="contact-grid">
          
          <div className="contact-info">
            <span className="contact-tag">GET STARTED</span>
            <h2 className="section-title">Ready To Turn Marketing Into Revenue?</h2>
            <p className="section-subtitle">
              Let's build your next growth engine. Schedule a strategy consultation or request a custom marketing pipeline audit.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <Mail className="contact-icon" />
                <div>
                  <h4>Email Us</h4>
                  <a href="mailto:growth@fabulousmedia.in">growth@fabulousmedia.in</a>
                </div>
              </div>
              <div className="contact-item">
                <Phone className="contact-icon" />
                <div>
                  <h4>Call Us</h4>
                  <a href="tel:+911244000000">+91 124 400 0000</a>
                </div>
              </div>
            </div>

            <div className="locations-wrapper">
              <h4>OFFICES</h4>
              <div className="locations-grid">
                <span className="loc-badge"><MapPin className="h-3 w-3 inline mr-1" /> India</span>
                <span className="loc-badge"><MapPin className="h-3 w-3 inline mr-1" /> UAE</span>
                <span className="loc-badge"><MapPin className="h-3 w-3 inline mr-1" /> USA</span>
                <span className="loc-badge"><MapPin className="h-3 w-3 inline mr-1" /> UK</span>
                <span className="loc-badge"><MapPin className="h-3 w-3 inline mr-1" /> Canada</span>
              </div>
            </div>
          </div>

          <div className="form-wrapper">
            <div className="form-card glass-card">
              {submitted ? (
                <div className="success-message">
                  <span className="success-icon">✓</span>
                  <h3>Audit Requested!</h3>
                  <p>Our growth engineering team will audit your marketing channels and reach out within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="audit-form">
                  <div className="form-row-2">
                    <div className="input-group">
                      <label htmlFor="name">Your Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        required 
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                      />
                    </div>
                    <div className="input-group">
                      <label htmlFor="email">Work Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        required 
                        placeholder="john@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="input-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        required 
                        placeholder="+1 (555) 000-0000"
                        value={formState.phone}
                        onChange={(e) => setFormState({...formState, phone: e.target.value})}
                      />
                    </div>
                    <div className="input-group">
                      <label htmlFor="company">Company Name</label>
                      <input 
                        type="text" 
                        id="company" 
                        required 
                        placeholder="Acme Corp"
                        value={formState.company}
                        onChange={(e) => setFormState({...formState, company: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label htmlFor="budget">Monthly Marketing Budget</label>
                    <select 
                      id="budget" 
                      required
                      value={formState.budget}
                      onChange={(e) => setFormState({...formState, budget: e.target.value})}
                    >
                      <option value="" disabled>Select budget range...</option>
                      <option value="under-5l">Under ₹5 Lakhs / $6k</option>
                      <option value="5l-15l">₹5 Lakhs - ₹15 Lakhs / $6k-$18k</option>
                      <option value="15l-50l">₹15 Lakhs - ₹50 Lakhs / $18k-$60k</option>
                      <option value="over-50l">₹50 Lakhs+ / $60k+</option>
                    </select>
                  </div>

                  <div className="input-group">
                    <label htmlFor="requirement">Core Requirements</label>
                    <textarea 
                      id="requirement" 
                      rows="3" 
                      required 
                      placeholder="E.g., Scaled SEO strategy, lead generation campaign, Hubspot automation setup..."
                      value={formState.requirement}
                      onChange={(e) => setFormState({...formState, requirement: e.target.value})}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary form-submit-btn">
                    Book Strategy Call <Send className="ml-2 h-4 w-4 inline" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        <footer className="footer-wrapper">
          <div className="footer-grid">
            
            <div className="footer-col brand-col">
              <img src="/logo.webp" alt="Fabulous Media Logo" className="footer-logo" />
              <p>Elite digital growth and performance marketing intelligence since 2008.</p>
              <div className="footer-socials">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" title="LinkedIn">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" title="Twitter">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" title="Facebook">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h3V1H13c-3 0-4 2-4 4v3z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">SEO Optimization</a></li>
                <li><a href="#services">Performance Marketing</a></li>
                <li><a href="#services">Social Media Strategy</a></li>
                <li><a href="#services">AI Automation Lab</a></li>
                <li><a href="#services">Web Architecture</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Resources</h4>
              <ul>
                <li><a href="#case-studies">Featured Case Studies</a></li>
                <li><a href="#story">Our Timeline</a></li>
                <li><a href="#faq">Client FAQs</a></li>
                <li><a href="#contact">Growth Audits</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact Info</h4>
              <p>Gurugram Hub (India)</p>
              <p>info@fabulousmedia.in</p>
              <p>+91 124 400 0000</p>
            </div>

          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Fabulous Media. All Rights Reserved.</p>
            <div className="footer-policies">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>

          {/* Giant Brand Watermark */}
          <div ref={brandRef} className="footer-giant-brand-wrap">
            <div className={`footer-giant-brand${brandVisible ? " visible" : ""}`}>
              Fabulous Media
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
