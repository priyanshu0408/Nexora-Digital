"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "../components/SmoothScroll";
import Hero from "../components/Hero";
import Trust from "../components/Trust";
import Story from "../components/Story";
import Services from "../components/Services";
import Results from "../components/Results";
import { ArrowRight } from "lucide-react";

// Lazy-load all below-the-fold sections — defers their JS until needed
const CaseStudies = dynamic(() => import("../components/CaseStudies"), {
  ssr: false,
  loading: () => <div className="section-loader" />,
});
const AILab = dynamic(() => import("../components/AILab"), {
  ssr: false,
  loading: () => <div className="section-loader" />,
});
const WhyUs = dynamic(() => import("../components/WhyUs"), {
  ssr: false,
  loading: () => <div className="section-loader" />,
});
const Awards = dynamic(() => import("../components/Awards"), {
  ssr: false,
  loading: () => <div className="section-loader" />,
});
const Leadership = dynamic(() => import("../components/Leadership"), {
  ssr: false,
  loading: () => <div className="section-loader" />,
});
const Testimonials = dynamic(() => import("../components/Testimonials"), {
  ssr: false,
  loading: () => <div className="section-loader" />,
});
const Insights = dynamic(() => import("../components/Insights"), {
  ssr: false,
  loading: () => <div className="section-loader" />,
});
const FAQ = dynamic(() => import("../components/FAQ"), {
  ssr: false,
  loading: () => <div className="section-loader" />,
});
const Contact = dynamic(() => import("../components/Contact"), {
  ssr: false,
  loading: () => <div className="section-loader" />,
});

export default function Home() {
  return (
    <SmoothScroll>
      <div className="home-layout">
        
        {/* Floating Navigation Header */}
        <header className="navbar glass-card">
          <div className="nav-container">
            <div className="nav-logo-wrapper">
              <div className="nav-logo">
                <img src="/logo.png" alt="Nexora Digital Logo" />
              </div>
            </div>
            
            <nav className="nav-links">
              <a href="#services" onClick={(e) => { e.preventDefault(); document.getElementById("services")?.scrollIntoView({ behavior: "smooth" }); }}>Services</a>
              <a href="#case-studies" onClick={(e) => { e.preventDefault(); document.getElementById("case-studies")?.scrollIntoView({ behavior: "smooth" }); }}>Case Studies</a>
              <a href="#story" onClick={(e) => { e.preventDefault(); document.getElementById("story")?.scrollIntoView({ behavior: "smooth" }); }}>Story</a>
              <a href="#leadership" onClick={(e) => { e.preventDefault(); document.getElementById("leadership")?.scrollIntoView({ behavior: "smooth" }); }}>Leadership</a>
              <a href="#insights" onClick={(e) => { e.preventDefault(); document.getElementById("insights")?.scrollIntoView({ behavior: "smooth" }); }}>Insights</a>
              <a href="#faq" onClick={(e) => { e.preventDefault(); document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" }); }}>FAQ</a>
            </nav>

            <div className="nav-cta-wrapper">
              <button 
                className="btn-primary nav-cta" 
                onClick={() => document.getElementById("contact-section")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get Growth Audit <ArrowRight className="ml-2 h-4 w-4 inline" />
              </button>
            </div>
          </div>
        </header>

        {/* Section wrappers mapping IDs for navigation anchor links */}
        <main>
          {/* Above-the-fold — loaded eagerly */}
          <div id="hero">
            <Hero />
          </div>
          
          <div id="trust">
            <Trust />
          </div>

          <div id="story">
            <Story />
          </div>

          <div id="services">
            <Services />
          </div>

          <div id="results">
            <Results />
          </div>

          {/* Below-the-fold — lazy loaded */}
          <div id="case-studies-section">
            <CaseStudies />
          </div>

          <div id="ai-lab">
            <AILab />
          </div>

          <div id="why-us">
            <WhyUs />
          </div>

          <div id="awards">
            <Awards />
          </div>

          <div id="leadership">
            <Leadership />
          </div>

          <div id="testimonials">
            <Testimonials />
          </div>

          <div id="insights">
            <Insights />
          </div>

          <div id="faq">
            <FAQ />
          </div>

          <div id="contact-section">
            <Contact />
          </div>
        </main>

      </div>
    </SmoothScroll>
  );
}
