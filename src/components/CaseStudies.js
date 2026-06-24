"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveHorizontal } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    title: "Chronex Watches",
    tag: "CONSUMER ELECTRONICS",
    metric: "4.2x ROAS",
    subMetric: "Ad Spend Efficiency",
    image: "/images/portfolio/CHRONEX.png",
    description: "Scaled e-commerce sales and programmatic ad strategies for a premium watch retailer's digital storefront and product lines."
  },
  {
    title: "VoltDrive Motors",
    tag: "COMMERCIAL EV SCALE",
    metric: "+250% Leads",
    subMetric: "Dealership Inquiries",
    image: "/images/portfolio/VOLTDRIVE.png",
    description: "Designed digital pipeline infrastructure for a leading EV truck manufacturer, scaling market presence across regions."
  },
  {
    title: "GlowCare Derma",
    tag: "CLINICAL DERMATOLOGY",
    metric: "+180% Growth",
    subMetric: "Patient Consultations",
    image: "/images/portfolio/GLOWCARE.png",
    description: "Engineered local SEO and targeted patient acquisition funnels, driving qualified clinical inquiries."
  },
  {
    title: "BrightSmile Clinics",
    tag: "HEALTH & WELLNESS",
    metric: "3.5x Bookings",
    subMetric: "Appointment Conversion Rate",
    image: "/images/portfolio/BRIGHTSMILE.png",
    description: "Scaled patient acquisition for multi-clinic systems through conversion rate optimized landing funnels."
  },
  {
    title: "VitalPath Wellness",
    tag: "PREVENTIVE HEALTHCARE",
    metric: "4.8x Lead Flow",
    subMetric: "Patient Registrations",
    image: "/images/portfolio/VITALPATH.png",
    description: "Automated customer acquisition journeys integrated with digital reputation management pipelines."
  },
  {
    title: "SkyBound Academy",
    tag: "AVIATION TRAINING",
    metric: "+120% Leads",
    subMetric: "Qualified Candidates",
    image: "/images/portfolio/SKYBOUND.png",
    description: "Designed digital lead generation pipelines targeting aspiring pilots for a premier flight training academy."
  }
];

function BeforeAfterSlider({ beforeSrc, afterSrc }) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleMouseMove = (e) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div 
      ref={containerRef} 
      className="slider-container"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* Before Image (Background) */}
      <img src={beforeSrc} alt="Before digital marketing optimization" className="slide-image" loading="lazy" />
      
      {/* Label Before */}
      <span className="slider-label before">BEFORE</span>

      {/* After Image (Overlaid, Clipped) */}
      <div 
        className="after-wrapper"
        style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
      >
        <img src={afterSrc} alt="After Nexora Digital growth campaign" className="slide-image" loading="lazy" />
        <span className="slider-label after">AFTER OPTIMIZATION</span>
      </div>

      {/* Slider Bar */}
      <div className="slider-bar" style={{ left: `${sliderPos}%` }}>
        <div className="slider-button">
          <MoveHorizontal className="h-4 w-4 text-white" />
        </div>
      </div>
    </div>
  );
}

export default function CaseStudies() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => {
        return -(track.scrollWidth - window.innerWidth);
      };

      gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="case-studies" className="case-studies-container">
      <div className="title-block">
        <span className="case-tag">CASE STUDIES</span>
        <h2 className="case-title">Growth Stories That Matter</h2>
      </div>

      <div ref={trackRef} className="horizontal-track">
        {projects.map((project, idx) => (
          <div className="project-panel" key={idx}>
            <div className="project-grid">
              
              {/* Left Info Column */}
              <div className="project-info">
                <span className="proj-tag">{project.tag}</span>
                <h3 className="proj-title">{project.title}</h3>
                
                <div className="proj-metrics">
                  <div className="metric-box">
                    <span className="metric-val">{project.metric}</span>
                    <span className="metric-lbl">{project.subMetric}</span>
                  </div>
                </div>

                <p className="proj-desc">{project.description}</p>
              </div>

              {/* Right Column: Dynamic Slider or Single Image Showcase */}
              <div className="project-visual">
                {project.afterImage ? (
                  <BeforeAfterSlider 
                    beforeSrc={project.beforeImage} 
                    afterSrc={project.afterImage} 
                  />
                ) : (
                  <div className="single-showcase-wrapper">
                    <img 
                      src={project.image} 
                      alt={`${project.title} growth showcase`} 
                      className="single-showcase-image" 
                      loading="lazy"
                    />
                  </div>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
