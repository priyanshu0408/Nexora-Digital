'use client';

import { Suspense, lazy, useRef, useEffect } from 'react';
import Image from 'next/image';

const Spline = lazy(() => import('@splinetool/react-spline'));

/**
 * InteractiveRobotSpline
 *  - Lazy-loads Spline with a branded spinner fallback
 *  - Completely kills the "Built with Spline" shadow-DOM watermark via
 *    a MutationObserver that injects a <style> into the shadow root
 *  - Overlays the Fabulous Media logo on the robot's cube pedestal,
 *    perspective-transformed to match the box face angle
 */
export function InteractiveRobotSpline({ scene, className }) {
  const containerRef = useRef(null);

  // Shadow-DOM watermark killer — runs once the canvas is in the DOM
  useEffect(() => {
    let observer;

    function killWatermark(root) {
      // Already injected?
      if (root.querySelector('#fm-wm-kill')) return;
      const style = document.createElement('style');
      style.id = 'fm-wm-kill';
      // Target every possible selector Spline uses for the badge
      style.textContent = `
        #logo,
        a#logo,
        [id="logo"],
        .logo,
        a[href*="spline.design"],
        a[href*="splinetool"] {
          display: none !important;
          opacity: 0 !important;
          visibility: hidden !important;
          pointer-events: none !important;
        }
      `;
      root.appendChild(style);
    }

    function scanForSplineViewer() {
      // @splinetool/react-spline renders a <canvas> but also a spline-viewer
      // web component in some versions. We target both.
      const candidates = containerRef.current
        ? containerRef.current.querySelectorAll('*')
        : [];

      for (const el of candidates) {
        if (el.shadowRoot) {
          killWatermark(el.shadowRoot);
          // Watch for future mutations inside the shadow root
          const mo = new MutationObserver(() => killWatermark(el.shadowRoot));
          mo.observe(el.shadowRoot, { childList: true, subtree: true });
        }
      }
    }

    // Poll until the Spline component mounts and its shadow DOM is ready
    const interval = setInterval(() => {
      scanForSplineViewer();
    }, 300);

    // Also observe the container for new children (canvas mounting)
    if (containerRef.current) {
      observer = new MutationObserver(scanForSplineViewer);
      observer.observe(containerRef.current, { childList: true, subtree: true });
    }

    return () => {
      clearInterval(interval);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className={`spline-wrapper ${className ?? ''}`}>
      <Suspense
        fallback={
          <div className="spline-fallback">
            <svg
              className="spline-spinner"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l2-2.647z" />
            </svg>
          </div>
        }
      >
        {/* Spline canvas — fills the wrapper */}
        <Spline scene={scene} className="spline-canvas" />

        {/*
          ── Brand logo over the Spline watermark ─────────────────────────
          Positioned at bottom-right to sit directly on top of the
          "Built with Spline" badge and fully cover it.
        */}
        <div className="spline-logo-stage" aria-hidden="true">
          <div className="spline-logo-surface" />
          <Image
            src="/logo.webp"
            alt="Fabulous Media"
            width={180}
            height={63}
            className="spline-logo-img"
            priority
          />
        </div>
      </Suspense>
    </div>
  );
}
