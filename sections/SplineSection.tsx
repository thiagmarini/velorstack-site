'use client';

import React from 'react';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { SplineErrorBoundary } from '@/components/SplineErrorBoundary';
import { useLanguage } from '@/context/LanguageContext';

const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

export default function SplineSection() {
  const { t } = useLanguage();

  return (
    <section
      id="tecnologia"
      className="relative w-full h-screen overflow-hidden border-t border-b border-neutral-4 spline-section"
      style={{ background: "#0a0a0a" }}
    >
      {/* Interactive 3D robot — full background, hue-shifted purple→green */}
      <SplineErrorBoundary>
        <InteractiveRobotSpline
          scene={ROBOT_SCENE_URL}
          className="absolute inset-0 z-0 w-full h-full"
        />
      </SplineErrorBoundary>

      {/* CSS hue-rotate + hide Spline watermark */}
      <style jsx>{`
        .spline-section :global(canvas) {
          filter: hue-rotate(210deg);
        }
        .spline-section :global(a[href*="spline"]),
        .spline-section :global(a[href*="spline.design"]),
        .spline-section :global([data-logo]),
        .spline-section :global(div > a[target="_blank"]),
        .spline-section :global(div[style*="position: absolute"][style*="bottom"]),
        .spline-section :global(div[style*="z-index"]:not([class])) {
          display: none !important;
          visibility: hidden !important;
          pointer-events: none !important;
          opacity: 0 !important;
          width: 0 !important;
          height: 0 !important;
          overflow: hidden !important;
        }
      `}</style>

      {/* Black cover over Spline watermark (bottom-right corner) */}
      <div
        className="absolute bottom-0 right-0 z-20 pointer-events-none"
        style={{
          width: '240px',
          height: '60px',
          background: '#0a0a0a',
        }}
        aria-hidden="true"
      />

      {/* Text overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-start pt-14 md:pt-20 lg:pt-24 px-4 pointer-events-none">
        <div className="text-center text-white drop-shadow-lg w-full max-w-2xl mx-auto">
          <h2 className="font-heading font-medium text-3xl md:text-4xl lg:text-5xl text-white leading-[1.15] tracking-tight">
            {t.spline.title}{" "}
            <br className="hidden md:block" />
            {t.spline.subtitle}
          </h2>
        </div>
      </div>
    </section>
  );
}
