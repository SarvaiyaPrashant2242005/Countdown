import React, { useMemo } from 'react';

/**
 * Animated SVG botanical crest with gold filigree & optional couple monogram.
 * Paths have className="crest-draw" so GSAP timelines can animate strokeDashoffset.
 */
export function FloralCrest({ monogram = 'A & A', size = 148, animateGlow = true }) {
  const uid = useMemo(() => Math.random().toString(36).slice(2, 7), []);

  return (
    <div
      className={`floral-crest ${animateGlow ? 'floral-crest--glow' : ''}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="floral-crest__svg"
      >
        <defs>
          <linearGradient id={`goldGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8E8B8" />
            <stop offset="45%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9C7A26" />
          </linearGradient>
          <radialGradient id={`haloGrad-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(232, 201, 122, 0.22)" />
            <stop offset="70%" stopColor="rgba(17, 56, 42, 0.08)" />
            <stop offset="100%" stopColor="rgba(4, 8, 6, 0)" />
          </radialGradient>
        </defs>

        <circle cx="100" cy="100" r="94" fill={`url(#haloGrad-${uid})`} />

        {/* Outer ornamental frame */}
        <circle
          cx="100"
          cy="100"
          r="76"
          stroke={`url(#goldGrad-${uid})`}
          strokeWidth="1"
          strokeOpacity="0.55"
          className="crest-draw"
        />
        <circle
          cx="100"
          cy="100"
          r="68"
          stroke={`url(#goldGrad-${uid})`}
          strokeWidth="0.8"
          strokeDasharray="3 5"
          strokeOpacity="0.65"
        />

        {/* Rotated diamond botanical arch */}
        <path
          d="M100 18 L182 100 L100 182 L18 100 Z"
          stroke={`url(#goldGrad-${uid})`}
          strokeWidth="0.9"
          strokeOpacity="0.45"
          className="crest-draw"
        />

        {/* Top & bottom lotus petals */}
        <path
          d="M100 14 C108 26, 110 38, 100 46 C90 38, 92 26, 100 14 Z"
          stroke={`url(#goldGrad-${uid})`}
          strokeWidth="1.2"
          fill="rgba(212, 175, 55, 0.08)"
          className="crest-draw"
        />
        <path
          d="M100 186 C108 174, 110 162, 100 154 C90 162, 92 174, 100 186 Z"
          stroke={`url(#goldGrad-${uid})`}
          strokeWidth="1.2"
          fill="rgba(212, 175, 55, 0.08)"
          className="crest-draw"
        />

        {/* Left & right laurel leaves */}
        <path
          d="M32 100 C46 72, 66 56, 86 44 M32 100 C46 128, 66 144, 86 156"
          stroke={`url(#goldGrad-${uid})`}
          strokeWidth="1.15"
          strokeLinecap="round"
          className="crest-draw"
        />
        <path
          d="M168 100 C154 72, 134 56, 114 44 M168 100 C154 128, 134 144, 114 156"
          stroke={`url(#goldGrad-${uid})`}
          strokeWidth="1.15"
          strokeLinecap="round"
          className="crest-draw"
        />

        {/* Delicate leaf buds */}
        <path
          d="M42 82 C36 74, 44 65, 50 72 M56 62 C52 54, 61 47, 66 55 M42 118 C36 126, 44 135, 50 128 M56 138 C52 146, 61 153, 66 145"
          stroke={`url(#goldGrad-${uid})`}
          strokeWidth="1"
          strokeLinecap="round"
          className="crest-draw"
        />
        <path
          d="M158 82 C164 74, 156 65, 150 72 M144 62 C148 54, 139 47, 134 55 M158 118 C164 126, 156 135, 150 128 M144 138 C148 146, 139 153, 134 145"
          stroke={`url(#goldGrad-${uid})`}
          strokeWidth="1"
          strokeLinecap="round"
          className="crest-draw"
        />

        {/* Monogram */}
        <text
          x="100"
          y="107"
          textAnchor="middle"
          fill={`url(#goldGrad-${uid})`}
          className="floral-crest__monogram"
        >
          {monogram}
        </text>
      </svg>
    </div>
  );
}

export default FloralCrest;
