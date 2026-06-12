"use client";

import { Award, Target, Globe, Lightbulb, Users, Cpu } from "lucide-react";

const benefits = [
  {
    icon: Award,
    title: "18+ Years Experience",
    desc: "Established in 2008. We have scaled with the digital economy, gathering deep domain wisdom that raw startups lack."
  },
  {
    icon: Users,
    title: "850+ Successful Clients",
    desc: "From local leaders to international giants, we have driven client pipelines across a massive cross-section of industries."
  },
  {
    icon: Globe,
    title: "Global Footprint",
    desc: "Delivering high-revenue marketing operations across major growth hubs including India, UAE, USA, UK, and Canada."
  },
  {
    icon: Target,
    title: "ROI Driven Strategy",
    desc: "We focus on pipeline velocity, leads, and actual revenue generated. No vanity metrics. No fluff."
  },
  {
    icon: Lightbulb,
    title: "Dedicated Experts",
    desc: "Access specialized squads of performance engineers, creative copywriters, SEO experts, and automation builders."
  },
  {
    icon: Cpu,
    title: "AI Powered Execution",
    desc: "We leverage proprietary AI prompts, predictive algorithms, and custom automation nodes to execute at maximum scale."
  }
];

export default function WhyUs() {
  return (
    <section className="why-us-section">
      <div className="bg-glow-bubble center-red"></div>
      <div className="bg-glow-bubble right-orange"></div>

      <div className="container">
        <div className="why-us-header">
          <span className="why-tag">ADVANTAGES</span>
          <h2 className="section-title">Why Brands Choose Fabulous</h2>
        </div>

        <div className="why-grid">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div key={idx} className="benefit-card glass-card">
                <div className="card-index">0{idx + 1}</div>
                <div className="benefit-icon-wrapper">
                  <Icon className="benefit-icon" />
                </div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-desc">{benefit.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
