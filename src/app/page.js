"use client";

import SmoothScroll from "../components/SmoothScroll";
import Hero from "../components/Hero";
import Trust from "../components/Trust";
import Story from "../components/Story";
import Services from "../components/Services";
import Results from "../components/Results";
import CaseStudies from "../components/CaseStudies";
import AILab from "../components/AILab";
import WhyUs from "../components/WhyUs";
import Awards from "../components/Awards";
import Leadership from "../components/Leadership";
import Testimonials from "../components/Testimonials";
import Insights from "../components/Insights";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="home-layout">
        
        {/* Floating Navigation Header */}
        <header className="navbar glass-card">
          <div className="nav-container">
            <div className="nav-logo-wrapper">
              <div className="nav-logo">
                <img src="/logo.webp" alt="Fabulous Media Logo" />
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

      <style jsx global>{`
        .navbar {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-width: 1200px;
          height: 70px;
          z-index: 1000;
          display: flex;
          align-items: center;
          padding: 0 30px;
          border-radius: 100px;
          background: rgba(5, 5, 5, 0.7);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .nav-logo-wrapper {
          flex: 1;
          display: flex;
          justify-content: flex-start;
          align-items: center;
        }

        .nav-cta-wrapper {
          flex: 1;
          display: flex;
          justify-content: flex-end;
          align-items: center;
        }

        .nav-logo {
          height: 36px;
          display: flex;
          align-items: center;
          border-right: 1px solid rgba(255, 255, 255, 0.15);
          margin-right: 16px;
          padding-right: 16px;
        }

        .nav-logo img {
          height: 100%;
          width: auto;
          object-fit: contain;
        }

        .nav-links {
          display: flex;
          gap: 30px;
        }

        .nav-links a {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--metallic-silver);
          transition: var(--transition-fast);
        }

        .nav-links a:hover {
          color: var(--primary-red);
        }

        .nav-cta {
          padding: 10px 20px;
          font-size: 0.85rem;
          border-radius: 50px;
        }

        @media (max-width: 900px) {
          .nav-links {
            display: none;
          }
          .navbar {
            padding: 0 20px;
            height: 60px;
          }
        }
      `}</style>
    </SmoothScroll>
  );
}
