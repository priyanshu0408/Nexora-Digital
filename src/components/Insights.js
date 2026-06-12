"use client";

import { ArrowRight, Calendar, Clock } from "lucide-react";

const articles = [
  {
    image: "/fab-feature-inbound.webp",
    category: "AI MARKETING",
    readTime: "5 Min Read",
    date: "June 10, 2026",
    title: "The AI Revolution in Revenue Marketing",
    desc: "How machine learning models and autonomous agent workflows are shifting client acquisitions from vanity traffic to direct pipeline revenue.",
  },
  {
    image: "/fab-feature-cro.webp",
    category: "SEARCH & SEO",
    readTime: "7 Min Read",
    date: "June 04, 2026",
    title: "Mastering Enterprise SEO at Global Scale",
    desc: "Key semantic optimization strategies and structured search hierarchies that allow scaling brands to rank for high-intent search segments.",
  },
  {
    image: "/NS-Creative.webp",
    category: "OPTIMIZATION",
    readTime: "4 Min Read",
    date: "May 28, 2026",
    title: "CRO Tweaks to Double Landing Conversions",
    desc: "A breakdown of micro-animation cues, visual hierarchies, and form structures that cut friction and accelerate user inquiry pipelines.",
  }
];

export default function Insights() {
  return (
    <section className="insights-section">
      <div className="container">
        
        <div className="insights-header">
          <span className="insights-tag">INSIGHTS & INTEL</span>
          <h2 className="section-title">Latest From Our Growth Lab</h2>
        </div>

        <div className="insights-grid">
          {articles.map((article, idx) => (
            <div key={idx} className="insight-card glass-card">
              
              {/* Thumbnail Container with Scale Transition */}
              <div className="insight-thumbnail-wrapper">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="insight-thumbnail" 
                  loading="lazy"
                />
                <span className="insight-badge">{article.category}</span>
              </div>

              {/* Text Meta Container */}
              <div className="insight-content">
                <div className="insight-meta">
                  <span className="meta-item">
                    <Calendar className="h-3 w-3 inline mr-1 text-red-500" />
                    {article.date}
                  </span>
                  <span className="meta-item">
                    <Clock className="h-3 w-3 inline mr-1 text-orange-400" />
                    {article.readTime}
                  </span>
                </div>
                
                <h3 className="insight-title">{article.title}</h3>
                <p className="insight-desc">{article.desc}</p>
                
                <div className="insight-footer">
                  <span className="read-more-btn">
                    Read Article <ArrowRight className="arrow-icon" />
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
