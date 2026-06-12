"use client";

import { useRef } from "react";
import { 
  Search, BarChart3, TrendingUp, Award, Laptop, Cpu, Sparkles, ArrowRight 
} from "lucide-react";

const servicesList = [
  {
    icon: Search,
    title: "Advanced SEO",
    description: "Organic Search & SERP Domination",
    details: "Go beyond traditional keyword lists. We focus on technical SEO excellence, content authority building, and semantic search optimization to ensure your brand dominates search results.",
    badge: null
  },
  {
    icon: BarChart3,
    title: "Performance Marketing",
    description: "Acquire & Scale Customers",
    details: "ROI-focused campaigns across Google Ads, Meta (Facebook & Instagram), LinkedIn, and programmatic channels, ensuring your advertising budget drives high-quality leads and sales.",
    badge: null
  },
  {
    icon: TrendingUp,
    title: "Conversion & CRO",
    description: "Turn Traffic Into Customers",
    details: "Analyze user behavior to identify and eliminate friction points in your digital journey. Optimizing landing pages and user experiences to maximize your visitor-to-sale metrics.",
    badge: null
  },
  {
    icon: Award,
    title: "Branding & Creative",
    description: "Build Trust & Connection",
    details: "Strategic branding, visual identity, corporate positioning, voice, guidelines, and high-impact creative assets that build trust and emotional resonance in global markets.",
    badge: null
  },
  {
    icon: Laptop,
    title: "UX & Technology",
    description: "High-Performance Digital Experiences",
    details: "Ultra-fast website architectures and mobile landing experiences built to convert, scale, and deliver exceptional user experience (UX) across all platforms.",
    badge: null
  },
  {
    icon: Cpu,
    title: "Growth Automation",
    description: "Scale Business Workflows",
    details: "Integrate customer journeys, set up automated lead nurturing drip flows, and streamline lifecycle funnels to compound digital marketing results systematically.",
    badge: null
  },
  {
    icon: Sparkles,
    title: "AI Growth Systems",
    description: "Predictive Analytics & Intelligence",
    details: "Utilize predictive campaign models, AI copywriting, automated lead classification, and personalized buyer paths to scale predictable, measurable results.",
    badge: "NEW"
  }
];

function ServiceCard({ service }) {
  const cardRef = useRef(null);
  const IconComponent = service.icon;

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rotateX = -(y - yc) / 10;
    const rotateY = (x - xc) / 10;
    
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div className="service-card-wrapper">
      <div 
        ref={cardRef}
        className="service-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="card-top">
          <div className="icon-wrapper">
            <IconComponent className="card-icon" />
          </div>
          {service.badge && (
            <span className="card-badge">{service.badge}</span>
          )}
        </div>

        <div className="card-body">
          <h3 className="card-title">{service.title}</h3>
          <h4 className="card-desc">{service.description}</h4>
          <p className="card-details">{service.details}</p>
        </div>

        <div className="card-footer">
          <span className="learn-more">
            Discover Solutions <ArrowRight className="arrow-icon" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section className="services-section">
      <div className="container">
        <div className="services-header">
          <span className="services-tag">CAPABILITIES</span>
          <h2 className="section-title">Everything Your Brand Needs To Grow</h2>
        </div>

        <div className="services-grid">
          {servicesList.map((service, idx) => (
            <ServiceCard key={idx} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
