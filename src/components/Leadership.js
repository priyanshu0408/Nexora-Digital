"use client";

import { useState } from "react";
import { Quote, Mail } from "lucide-react";

export default function Leadership() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // range -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // range -0.5 to 0.5
    
    // Scale motion
    setParallax({
      x: x * 30, // move up to 30px
      y: y * 30
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section className="leadership-section">
      <div className="container">
        <div className="leadership-grid">
          
          {/* Left Column: Parallax Portrait */}
          <div 
            className="portrait-side"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="depth-container">
              {/* Background Layer */}
              <div 
                className="depth-layer bg-plate"
                style={{
                  transform: `translate(${parallax.x * -0.5}px, ${parallax.y * -0.5}px)`
                }}
              ></div>

              {/* Founder Main Portrait Layer */}
              <div 
                className="depth-layer portrait-wrapper"
                style={{
                  transform: `translate(${parallax.x * 0.4}px, ${parallax.y * 0.4}px)`
                }}
              >
                <img 
                  src="/Nikhil-Sir-2234251.webp" 
                  alt="Nikhil Sharma - Founder of Fabulous Media"
                  className="founder-portrait"
                  loading="lazy"
                />
              </div>

              {/* Foreground Overlay Badge Layer */}
              <div 
                className="depth-layer creative-overlay"
                style={{
                  transform: `translate(${parallax.x * 1.2}px, ${parallax.y * 1.2}px)`
                }}
              >
                <img 
                  src="/NS-Creative.webp" 
                  alt="Nikhil Sharma Creative Campaign Asset"
                  className="creative-badge"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Founder Copy */}
          <div className="content-side">
            <span className="lead-tag">FOUNDER SPOTLIGHT</span>
            <h2 className="section-title">
              Meet The Vision Behind Fabulous Media
            </h2>
            
            <div className="quote-box">
              <Quote className="quote-icon" />
              <p className="quote-text">
                We don't build standard campaigns. We architect growth machines that integrate marketing intelligence with commercial velocity.
              </p>
            </div>

            <h3 className="founder-name">Nikhil Sharma</h3>
            <span className="founder-title">Founder & Chief Growth Architect</span>

            <div className="founder-tabs">
              <div className="tab-item">
                <h4>MISSION</h4>
                <p>Equip high-ambition organizations with performance marketing tech that reliably influences bottom-line revenue.</p>
              </div>
              <div className="tab-item">
                <h4>VISION</h4>
                <p>Become the primary intelligence engine driving global customer acquisition operations for market leaders.</p>
              </div>
              <div className="tab-item">
                <h4>PHILOSOPHY</h4>
                <p>Eliminate speculative spend. Verify results. Scale only what converts. Incorporate AI pipelines at every node.</p>
              </div>
            </div>

            <div className="social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn Profile">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="mailto:nikhil@fabulousmedia.in" className="social-link" title="Email Nikhil">
                <Mail className="h-5 w-5" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
