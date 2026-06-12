"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Story() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const logoRef = useRef(null);
  
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create scroll timeline for the pinned sequence
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });

      // Animate the large background logo
      tl.to(logoRef.current, {
        x: "30px",
        y: "-60px",
        scale: 1.15,
        opacity: 0.07,
        duration: 1.2,
        ease: "power1.out",
      })
      .to(logoRef.current, {
        x: "-20px",
        y: "-120px",
        scale: 1.3,
        opacity: 0.03,
        duration: 1.2,
        ease: "power1.inOut",
      });

      // Slide and stack cards
      // Card 1 starts visible, fades out as Card 2 slides in
      tl.to(card1Ref.current, {
        yPercent: -150,
        opacity: 0,
        duration: 0.8,
      }, 0);

      // Card 2 slides up from bottom
      tl.fromTo(card2Ref.current, 
        { yPercent: 150, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1 },
        0.2
      );

      // Card 2 slides out
      tl.to(card2Ref.current, {
        yPercent: -150,
        opacity: 0,
        duration: 0.8,
      }, 1.2);

      // Card 3 slides up
      tl.fromTo(card3Ref.current,
        { yPercent: 150, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1 },
        1.4
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="story-scroll-container">
      <div ref={stickyRef} className="sticky-viewport">
        
        {/* Large Floating Logo watermark */}
        <div ref={logoRef} className="large-floating-logo">
          <img src="/logo.webp" alt="Fabulous Logo" />
        </div>

        <div className="story-grid">
          {/* Left Side: Scroll Indicator/Title */}
          <div className="story-intro">
            <span className="story-sub">OUR JOURNEY</span>
            <h2 className="story-main-title">
              From Vision<br />
              To Global Growth.
            </h2>
            <div className="progress-track">
              <div className="progress-indicator"></div>
            </div>
          </div>

          {/* Right Side: Pinned Scroll Cards */}
          <div className="story-cards-container">
            
            {/* Milestones Card 1 */}
            <div ref={card1Ref} className="story-card glass-card">
              <div className="card-year">2008</div>
              <h3 className="card-headline">Founded with a single mission</h3>
              <p className="card-text">
                Fabulous Media began in 2008 with a simple, disruptive objective: helping businesses achieve real, measurable growth through performance digital marketing.
              </p>
              <div className="card-glow red"></div>
            </div>

            {/* Milestones Card 2 */}
            <div ref={card2Ref} className="story-card glass-card absolute-card">
              <div className="card-year">THE EVOLUTION</div>
              <h3 className="card-headline">Pioneering digital change</h3>
              <div className="evolution-flow">
                <span className="flow-step">Traditional Media</span>
                <span className="flow-arrow">↓</span>
                <span className="flow-step">Digital Marketing</span>
                <span className="flow-arrow">↓</span>
                <span className="flow-step font-bold">Performance Ads</span>
                <span className="flow-arrow">↓</span>
                <span className="flow-step highlighted">AI Growth Systems</span>
              </div>
              <div className="card-glow orange"></div>
            </div>

            {/* Milestones Card 3 */}
            <div ref={card3Ref} className="story-card glass-card absolute-card">
              <div className="card-year">TODAY</div>
              <h3 className="card-headline">Global Growth Engine</h3>
              <p className="card-text">
                Today, Fabulous Media stands as one of India's most trusted growth and intelligence agencies, driving scaling pipelines for brands across 35+ countries.
              </p>
              <div className="card-glow red"></div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
