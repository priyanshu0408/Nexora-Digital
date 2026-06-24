"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { InteractiveRobotSpline } from "@/components/ui/interactive-3d-robot";

const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

// Keywords positioned around the robot — coordinates tuned to the 600px tall container
const SERVICE_NODES = [
  {
    label: "SEO",
    metric: "+140% Org Traffic",
    description: "Search engine domination",
    left: "9%",
    top: "36%",
    delay: 0,
  },
  {
    label: "Web Design",
    metric: "3.5x Conversion",
    description: "High-performance websites",
    left: "25%",
    top: "15%",
    delay: 80,
  },
  {
    label: "Social Media",
    metric: "12M+ Engagement",
    description: "Viral brand visibility",
    left: "50%",
    top: "5%",
    delay: 160,
  },
  {
    label: "Ads",
    metric: "4.8x Avg ROAS",
    description: "Paid acquisition scaling",
    left: "75%",
    top: "15%",
    delay: 240,
  },
  {
    label: "Automation",
    metric: "80% Time Saved",
    description: "Smart AI-driven workflows",
    left: "91%",
    top: "36%",
    delay: 320,
  },
];

function AnimatedMetric({ value, suffix = "", prefix = "", duration = 1500 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    let startTime;
    let animationFrameId;
    
    const targetValue = parseFloat(value);
    const isFloat = value.includes(".");
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const currentVal = easeProgress * targetValue;
            
            if (isFloat) {
              setCount(currentVal.toFixed(1));
            } else {
              setCount(Math.floor(currentVal));
            }
            
            if (progress < 1) {
              animationFrameId = requestAnimationFrame(animate);
            }
          };
          animationFrameId = requestAnimationFrame(animate);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [value, duration]);

  return (
    <span ref={elementRef}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const robotZoneRef = useRef(null);
  const [activeTag, setActiveTag] = useState(null);

  useEffect(() => {
    let rafId;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(() => {
        if (robotZoneRef.current) {
          const scrolled = window.scrollY;
          const height = window.innerHeight;
          const progress = Math.min(Math.max(scrolled / height, 0), 1);
          robotZoneRef.current.style.opacity = String(1 - progress * 0.6);
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);


  return (
    <section className="hero-section">
      <div className="hero-grid">
        {/* Left Side Content */}
        <div className="hero-content">
          <div className="hero-tag">
            <span className="pulsing-red-dot"></span>
            17+ Years | 1000+ Brands | 3.2x Avg ROI
          </div>
          
          <h1 className="hero-title">
            Marketing That Doesn't Chase Attention.<br />
            <span className="gradient-text">It Creates Revenue.</span>
          </h1>
          
          <p className="hero-subtitle">
            Integrated growth across performance marketing, SEO, CRO, and revenue optimization — built to scale predictable, measurable results.
          </p>

          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => document.getElementById("contact-section")?.scrollIntoView({ behavior: "smooth" })}>
              Get Free Growth Audit <ArrowUpRight className="ml-2 h-5 w-5 inline" />
            </button>
            <button className="btn-secondary" onClick={() => document.getElementById("case-studies-section")?.scrollIntoView({ behavior: "smooth" })}>
              View Case Studies
            </button>
          </div>
        </div>

        {/* Right Side — Spline Robot + floating keyword tags */}
        <div
          ref={robotZoneRef}
          className="hero-robot-zone"
        >
          {/* 3D Robot canvas */}
          <div className="hero-scene-container">
            <InteractiveRobotSpline
              scene={ROBOT_SCENE_URL}
              className="w-full h-full"
            />
          </div>

          {/* Glowing connector arch line */}
          <svg className="hero-arch-svg" viewBox="0 0 1000 600" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="arch-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--primary-red)" stopOpacity="0.0" />
                <stop offset="25%" stopColor="var(--primary-red)" stopOpacity="0.4" />
                <stop offset="50%" stopColor="var(--orange-accent)" stopOpacity="0.65" />
                <stop offset="75%" stopColor="var(--primary-red)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="var(--primary-red)" stopOpacity="0.0" />
              </linearGradient>
              <filter id="arch-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 90 216 Q 500 -156 910 216"
              stroke="url(#arch-gradient)"
              strokeWidth="3"
              strokeDasharray="6 6"
              filter="url(#arch-glow)"
              opacity="0.85"
            />
          </svg>

          {/* Floating service keyword tags wrapper */}
          {SERVICE_NODES.map((node, i) => (
            <div
              key={node.label}
              className="robot-kw-wrapper"
              style={{
                left: node.left,
                top: node.top,
              }}
            >
              <div
                className={`robot-kw-tag${activeTag === i ? " active" : ""}`}
                style={{
                  animationDelay: `${node.delay + 900}ms`,
                }}
                onMouseEnter={() => setActiveTag(i)}
                onMouseLeave={() => setActiveTag(null)}
              >
                <div className="robot-kw-header">
                  <span className="robot-kw-dot" />
                  <span className="robot-kw-name">{node.label}</span>
                </div>

                {/* Expandable details */}
                <div className="robot-kw-body">
                  <div className="robot-kw-body-inner">
                    <div className="robot-kw-metric">{node.metric}</div>
                    <div className="robot-kw-desc">{node.description}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Metrics Bar */}
      <div className="metrics-bar">
        <div className="metric-item">
          <div className="metric-number">
            <AnimatedMetric value="1000" suffix="+" />
          </div>
          <div className="metric-label">Brands</div>
        </div>
        <div className="metric-item">
          <div className="metric-number">
            <AnimatedMetric value="3.2" suffix="x" />
          </div>
          <div className="metric-label">Avg ROI</div>
        </div>
        <div className="metric-item">
          <div className="metric-number">
            <AnimatedMetric value="17" suffix="+" />
          </div>
          <div className="metric-label">Years</div>
        </div>
        <div className="metric-item">
          <div className="metric-number">
            <AnimatedMetric value="500" prefix="₹" suffix="Cr+" />
          </div>
          <div className="metric-label">Revenue Influenced</div>
        </div>
      </div>
    </section>
  );
}
