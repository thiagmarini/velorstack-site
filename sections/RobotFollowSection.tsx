'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';

interface MouseOffset {
  x: number;
  y: number;
  eyeX: number;
  eyeY: number;
  headRotate: number;
}

export default function RobotFollowSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState<MouseOffset>({
    x: 0,
    y: 0,
    eyeX: 0,
    eyeY: 0,
    headRotate: 0,
  });
  const [blink, setBlink] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    // Normalize to -1 to 1
    const nx = Math.max(-1, Math.min(1, dx / (rect.width / 2)));
    const ny = Math.max(-1, Math.min(1, dy / (rect.height / 2)));

    setOffset({
      x: nx * 12,
      y: ny * 8,
      eyeX: nx * 6,
      eyeY: ny * 5,
      headRotate: nx * 5,
    });
  }, []);

  // Random blink effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3000 + Math.random() * 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 lg:py-28 overflow-hidden border-b border-neutral-4"
      style={{ background: '#050505' }}
      onMouseMove={handleMouseMove}
    >
      {/* Subtle ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 600px 400px at 50% 50%, rgba(34,197,94,0.04) 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 flex flex-col items-center gap-12">
        {/* Title */}
        <div className="text-center">
          <p className="font-sans text-xs text-primary-11 uppercase tracking-widest mb-4 font-semibold">
            Inteligência interativa
          </p>
          <h2 className="font-heading font-medium text-3xl md:text-4xl text-neutral-12 leading-tight tracking-tight">
            Tecnologia que responde a você.
          </h2>
        </div>

        {/* Interactive Robot SVG */}
        <div className="relative w-[280px] h-[320px] md:w-[340px] md:h-[380px] select-none">
          <svg
            viewBox="0 0 340 380"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-label="Robô interativo que segue o mouse"
          >
            {/* Glow behind robot */}
            <defs>
              <radialGradient id="robotGlow" cx="50%" cy="45%" r="40%">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="bodyGrad" x1="170" y1="140" x2="170" y2="340" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1a1a1a" />
                <stop offset="100%" stopColor="#0d0d0d" />
              </linearGradient>
              <linearGradient id="headGrad" x1="170" y1="40" x2="170" y2="180" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#222222" />
                <stop offset="100%" stopColor="#161616" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Background glow */}
            <ellipse cx="170" cy="170" rx="160" ry="140" fill="url(#robotGlow)" />

            {/* Antenna */}
            <g
              style={{
                transform: `translate(${offset.x * 0.3}px, ${offset.y * 0.2}px)`,
                transition: 'transform 0.15s ease-out',
                transformOrigin: '170px 70px',
              }}
            >
              <line x1="170" y1="65" x2="170" y2="30" stroke="#333" strokeWidth="3" strokeLinecap="round" />
              <circle cx="170" cy="24" r="7" fill="#1a1a1a" stroke="#22c55e" strokeWidth="1.5" filter="url(#glow)" />
              <circle cx="170" cy="24" r="3" fill="#22c55e" opacity="0.9">
                <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
              </circle>
            </g>

            {/* Head group — follows mouse */}
            <g
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) rotate(${offset.headRotate}deg)`,
                transition: 'transform 0.12s ease-out',
                transformOrigin: '170px 120px',
              }}
            >
              {/* Head shape */}
              <rect x="90" y="60" width="160" height="120" rx="28" fill="url(#headGrad)" stroke="#2a2a2a" strokeWidth="1.5" />

              {/* Face plate */}
              <rect x="105" y="75" width="130" height="90" rx="18" fill="#111" stroke="#1f1f1f" strokeWidth="1" />

              {/* Left eye socket */}
              <ellipse cx="140" cy="115" rx="22" ry={blink ? 2 : 20} fill="#0a0a0a" stroke="#22c55e" strokeWidth="1" strokeOpacity="0.3"
                style={{ transition: 'ry 0.1s ease' }}
              />
              {/* Left pupil */}
              <circle
                cx={140 + offset.eyeX}
                cy={115 + offset.eyeY}
                r={blink ? 1 : 8}
                fill="#22c55e"
                filter="url(#glow)"
                style={{ transition: 'cx 0.1s ease-out, cy 0.1s ease-out, r 0.08s ease' }}
              />
              <circle
                cx={140 + offset.eyeX * 0.7}
                cy={113 + offset.eyeY * 0.7}
                r={blink ? 0 : 3}
                fill="#4ade80"
                opacity="0.8"
                style={{ transition: 'cx 0.1s ease-out, cy 0.1s ease-out, r 0.08s ease' }}
              />

              {/* Right eye socket */}
              <ellipse cx="200" cy="115" rx="22" ry={blink ? 2 : 20} fill="#0a0a0a" stroke="#22c55e" strokeWidth="1" strokeOpacity="0.3"
                style={{ transition: 'ry 0.1s ease' }}
              />
              {/* Right pupil */}
              <circle
                cx={200 + offset.eyeX}
                cy={115 + offset.eyeY}
                r={blink ? 1 : 8}
                fill="#22c55e"
                filter="url(#glow)"
                style={{ transition: 'cx 0.1s ease-out, cy 0.1s ease-out, r 0.08s ease' }}
              />
              <circle
                cx={200 + offset.eyeX * 0.7}
                cy={113 + offset.eyeY * 0.7}
                r={blink ? 0 : 3}
                fill="#4ade80"
                opacity="0.8"
                style={{ transition: 'cx 0.1s ease-out, cy 0.1s ease-out, r 0.08s ease' }}
              />

              {/* Mouth — subtle line */}
              <path
                d={`M145,${148 + offset.y * 0.2} Q170,${155 + offset.y * 0.5} 195,${148 + offset.y * 0.2}`}
                stroke="#22c55e"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                opacity="0.5"
                style={{ transition: 'd 0.12s ease-out' }}
              />

              {/* Ear details */}
              <rect x="80" y="95" width="14" height="30" rx="4" fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="1" />
              <rect x="246" y="95" width="14" height="30" rx="4" fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="1" />
              <circle cx="87" cy="110" r="3" fill="#22c55e" opacity="0.4">
                <animate attributeName="opacity" values="0.4;0.15;0.4" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="253" cy="110" r="3" fill="#22c55e" opacity="0.4">
                <animate attributeName="opacity" values="0.4;0.15;0.4" dur="3s" begin="1.5s" repeatCount="indefinite" />
              </circle>
            </g>

            {/* Neck */}
            <rect
              x="155"
              y="178"
              width="30"
              height="20"
              rx="4"
              fill="#161616"
              stroke="#222"
              strokeWidth="1"
              style={{
                transform: `translate(${offset.x * 0.4}px, 0)`,
                transition: 'transform 0.15s ease-out',
              }}
            />

            {/* Body */}
            <g
              style={{
                transform: `translate(${offset.x * 0.15}px, 0)`,
                transition: 'transform 0.2s ease-out',
              }}
            >
              <rect x="100" y="196" width="140" height="110" rx="16" fill="url(#bodyGrad)" stroke="#2a2a2a" strokeWidth="1.5" />

              {/* Chest plate */}
              <rect x="130" y="215" width="80" height="50" rx="8" fill="#0d0d0d" stroke="#1f1f1f" strokeWidth="1" />

              {/* Chest indicator lights */}
              <circle cx="150" cy="232" r="4" fill="#22c55e" opacity="0.7">
                <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="170" cy="232" r="4" fill="#22c55e" opacity="0.5">
                <animate attributeName="opacity" values="0.5;0.2;0.5" dur="2.5s" begin="0.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="190" cy="232" r="4" fill="#22c55e" opacity="0.7">
                <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.5s" begin="1.6s" repeatCount="indefinite" />
              </circle>

              {/* Chest line details */}
              <line x1="140" y1="250" x2="200" y2="250" stroke="#1f1f1f" strokeWidth="1" />
              <line x1="145" y1="258" x2="195" y2="258" stroke="#1a1a1a" strokeWidth="1" />

              {/* Arms */}
              <rect x="72" y="205" width="24" height="70" rx="10" fill="#161616" stroke="#2a2a2a" strokeWidth="1" />
              <rect x="244" y="205" width="24" height="70" rx="10" fill="#161616" stroke="#2a2a2a" strokeWidth="1" />

              {/* Arm joints */}
              <circle cx="84" cy="210" r="6" fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="1" />
              <circle cx="256" cy="210" r="6" fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="1" />
            </g>

            {/* Ground shadow */}
            <ellipse cx="170" cy="335" rx="90" ry="8" fill="#22c55e" opacity="0.04" />
          </svg>
        </div>

        {/* Subtitle */}
        <p className="font-sans text-sm text-neutral-9 text-center max-w-md leading-6">
          Mova o mouse e veja a tecnologia em ação. Construímos interfaces que
          respondem, se adaptam e encantam.
        </p>
      </div>
    </section>
  );
}
