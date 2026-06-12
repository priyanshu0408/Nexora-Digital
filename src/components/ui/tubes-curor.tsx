"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function TubesCursor() {
  const [themeColors, setThemeColors] = useState<{tubes: string[], lights: string[]} | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Read theme colors from CSS variables once on mount
  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const primary = style.getPropertyValue('--primary-red').trim() || "#F30808";
    const crimson = style.getPropertyValue('--deep-crimson').trim() || "#B60000";
    const orange = style.getPropertyValue('--orange-accent').trim() || "#F89A2C";
    const white = style.getPropertyValue('--pure-white').trim() || "#FFFFFF";
    const silver = style.getPropertyValue('--metallic-silver').trim() || "#D9D9D9";

    setThemeColors({
      tubes: [primary, crimson, orange],
      lights: [crimson, orange, white, silver]
    });
  }, []);

  // Forward pointer events and clicks to the iframe securely
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent | MouseEvent | TouchEvent) => {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        let x = 0, y = 0;
        if (window.TouchEvent && e instanceof TouchEvent && e.touches.length > 0) {
          x = e.touches[0].clientX;
          y = e.touches[0].clientY;
        } else if ('clientX' in e) {
          x = (e as MouseEvent).clientX;
          y = (e as MouseEvent).clientY;
        }
        
        iframeRef.current.contentWindow.postMessage({ type: 'pointermove', x, y }, '*');
      }
    };

    const handleClick = () => {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage({ type: 'click' }, '*');
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  if (!themeColors) return null;

  // The srcDoc completely isolates the library so it cannot read the main document's 20,000px scroll height
  const srcDoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body, html { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: transparent; }
          canvas { display: block; width: 100%; height: 100%; }
        </style>
      </head>
      <body>
        <canvas id="cursor-canvas"></canvas>
        <script>
          const tubesPalette = ${JSON.stringify(themeColors.tubes)};
          const lightsPalette = ${JSON.stringify(themeColors.lights)};
          
          function getRandomColors(palette, count) {
            const shuffled = [...palette].sort(() => 0.5 - Math.random());
            return shuffled.slice(0, count);
          }

          let appInstance = null;

          // Native dynamic import bypassed from Turbopack because it's inside an iframe string
          new Function("return import('https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js')")()
            .then(module => {
               const TubesCursorClass = module.default;
               appInstance = TubesCursorClass(document.getElementById('cursor-canvas'), {
                 tubes: { 
                   colors: tubesPalette, 
                   lights: { intensity: 200, colors: lightsPalette },
                   minRadius: 0.0005,
                   maxRadius: 0.003,
                   count: 6
                 }
               });
            })
            .catch(err => console.error("Iframe script error: ", err));

          // Receive pointer coordinates from main window
          window.addEventListener('message', (e) => {
            if (e.data && e.data.type === 'pointermove') {
              const canvas = document.getElementById('cursor-canvas');
              if (canvas) {
                const pointerEv = new PointerEvent('pointermove', {
                  clientX: e.data.x,
                  clientY: e.data.y,
                  bubbles: true,
                  cancelable: true
                });
                const mouseEv = new MouseEvent('mousemove', {
                  clientX: e.data.x,
                  clientY: e.data.y,
                  bubbles: true,
                  cancelable: true
                });
                canvas.dispatchEvent(pointerEv);
                canvas.dispatchEvent(mouseEv);
              }
            } else if (e.data && e.data.type === 'click') {
               if (appInstance) {
                 appInstance.tubes.setColors(getRandomColors(tubesPalette, 3));
                 appInstance.tubes.setLightsColors(getRandomColors(lightsPalette, 4));
               }
            }
          });
        </script>
      </body>
    </html>
  `;

  return (
    <iframe
      ref={iframeRef}
      srcDoc={srcDoc}
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999,
        border: 'none',
        outline: 'none',
        mixBlendMode: 'screen', 
        opacity: 0.8 
      }}
      title="Cursor Trail Overlay"
      sandbox="allow-scripts allow-same-origin"
    />
  );
}
