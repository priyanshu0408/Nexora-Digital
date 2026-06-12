"use client";

import { useEffect, useRef, useState } from "react";

function CounterItem({ endValue, suffix, label }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animateCounter();
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  const animateCounter = () => {
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * endValue);
      
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(endValue);
      }
    };

    requestAnimationFrame(updateCounter);
  };

  return (
    <div ref={elementRef} className="counter-item glass-card">
      <div className="counter-number-wrapper">
        <span className="counter-number">{count}</span>
        <span className="counter-suffix">{suffix}</span>
      </div>
      <div className="counter-label">{label}</div>
    </div>
  );
}

export default function Results() {
  return (
    <section className="results-section">
      <div className="results-bg-lines">
        <svg className="bg-svg" viewBox="0 0 1440 400" fill="none" preserveAspectRatio="none">
          <path d="M-100 300 C 300 260, 600 380, 900 240 C 1200 100, 1400 280, 1600 200" stroke="rgba(243, 8, 8, 0.08)" strokeWidth="4" />
          <path d="M-100 200 C 200 280, 500 120, 800 290 C 1100 460, 1300 180, 1600 280" stroke="rgba(248, 154, 44, 0.06)" strokeWidth="2" />
        </svg>
      </div>

      <div className="container">
        <div className="results-header">
          <span className="results-tag">THE PROOF</span>
          <h2 className="section-title">Results Speak Louder Than Promises</h2>
        </div>

        <div className="results-grid">
          <CounterItem endValue={10} suffix="M+" label="Leads Generated" />
          <CounterItem endValue={100} suffix="M+" label="Website Visits" />
          <CounterItem endValue={500} suffix="Cr+" label="Revenue Influenced" />
          <CounterItem endValue={1000} suffix="+" label="Brands Served" />
        </div>
      </div>
    </section>
  );
}
