"use client";

import { useEffect, useRef, useState } from "react";
import { Award, ShieldCheck, Trophy, Sparkles, Star } from "lucide-react";

const awards = [
  {
    icon: Trophy,
    title: "Most Influential Digital Marketing Expert",
    giver: "National Business Awards",
    year: "2024",
    desc: "Recognizing leaders shaping performance and digital marketing ecosystems."
  },
  {
    icon: Star,
    title: "Top Digital Marketing Consultant",
    giver: "Global Agency Rankings",
    year: "2023",
    desc: "Awarded for exceptional ROI results and multi-channel marketing consultation."
  },
  {
    icon: Sparkles,
    title: "Fearless Entrepreneur",
    giver: "Business Leadership Forums",
    year: "2022",
    desc: "Commending founders driving disruptive growth across tech and advertising sectors."
  },
  {
    icon: ShieldCheck,
    title: "Global Partnership Network",
    giver: "Certified Channels",
    year: "Active",
    desc: "Premier credentials and compliance standards with top search and ad networks."
  }
];

export default function Awards() {
  const containerRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section 
      ref={containerRef} 
      className="awards-section"
      onMouseMove={handleMouseMove}
    >
      <div 
        className="spotlight-layer" 
        style={{
          background: `radial-gradient(circle 350px at ${coords.x}px ${coords.y}px, rgba(243, 8, 8, 0.1) 0%, rgba(5, 5, 5, 0) 80%)`
        }}
      ></div>

      <div className="container">
        <div className="awards-header">
          <span className="awards-tag">RECOGNITIONS</span>
          <h2 className="section-title">Recognition Earned Through Results</h2>
        </div>

        <div className="awards-grid">
          {awards.map((award, idx) => {
            const Icon = award.icon;
            return (
              <div key={idx} className="award-card glass-card">
                <div className="award-card-inner">
                  
                  <div className="award-header">
                    <span className="award-year">{award.year}</span>
                    <div className="award-icon-box">
                      <Icon className="award-icon" />
                    </div>
                  </div>

                  <h3 className="award-title">{award.title}</h3>
                  <span className="award-giver">{award.giver}</span>
                  <p className="award-desc">{award.desc}</p>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
