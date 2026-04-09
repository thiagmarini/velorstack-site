'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';

const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-transparent">
      <svg
        className="animate-spin h-5 w-5 mr-3"
        style={{ color: '#22c55e' }}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l2-2.647z"
        />
      </svg>
    </div>
  ),
});

interface InteractiveRobotSplineProps {
  scene: string;
  className?: string;
}

export function InteractiveRobotSpline({ scene, className }: InteractiveRobotSplineProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // Remove Spline watermark when it appears in the DOM
    const removeWatermark = () => {
      const links = wrapper.querySelectorAll('a');
      links.forEach((a) => {
        if (
          a.href?.includes('spline') ||
          a.textContent?.toLowerCase().includes('built with') ||
          a.textContent?.toLowerCase().includes('spline')
        ) {
          a.remove();
        }
      });

      // Also remove any absolutely positioned div at the bottom (watermark container)
      const allDivs = wrapper.querySelectorAll('div');
      allDivs.forEach((div) => {
        const style = div.getAttribute('style') || '';
        if (
          style.includes('position: absolute') &&
          style.includes('bottom') &&
          !div.querySelector('canvas')
        ) {
          const hasLink = div.querySelector('a');
          if (hasLink) {
            div.remove();
          }
        }
      });
    };

    // Watch for DOM changes (Spline injects watermark after canvas loads)
    const observer = new MutationObserver(() => {
      removeWatermark();
    });

    observer.observe(wrapper, {
      childList: true,
      subtree: true,
    });

    // Also run periodically for the first few seconds
    const intervals = [500, 1000, 2000, 3000, 5000];
    const timers = intervals.map((ms) => setTimeout(removeWatermark, ms));

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={className} style={{ position: 'relative' }}>
      <Spline scene={scene} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
