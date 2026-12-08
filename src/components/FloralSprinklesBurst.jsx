import React from 'react';
import { motion } from 'framer-motion';

// Deterministic floral petals & golden sprinkles so render stays pure and smooth on mobile
const PETALS = Array.from({ length: 22 }, (_, i) => {
  const angle = (i / 22) * Math.PI * 2;
  const radius = 110 + (i % 4) * 55;
  return {
    id: `petal-${i}`,
    endX: Math.cos(angle) * radius,
    endY: Math.sin(angle) * radius * 0.72 + 40,
    rotate: (i * 47) % 360,
    delay: (i % 5) * 0.06,
    duration: 2.2 + (i % 4) * 0.4,
    scale: 0.75 + (i % 3) * 0.25,
    isGold: i % 3 === 0,
  };
});

const SPRINKLES = Array.from({ length: 28 }, (_, i) => {
  const leftPct = ((i * 37) % 94) + 3;
  const delay = (i % 7) * 0.22;
  const duration = 3.2 + (i % 5) * 0.55;
  const size = 4 + (i % 4) * 2;
  return {
    id: `sprinkle-${i}`,
    leftPct,
    delay,
    duration,
    size,
    driftX: ((i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 8)),
  };
});

/**
 * Celebratory flowering blooms + falling golden sprinkles & rose petals
 * triggered when the visitor taps the first photo to reveal the wedding date.
 */
export function FloralSprinklesBurst({ active }) {
  if (!active) return null;

  return (
    <div className="floral-burst-layer" aria-hidden="true">
      {/* Blossoming Royal Lotus / Flower Accents at Corners & Center */}
      <motion.div
        className="floral-bloom floral-bloom--top-left"
        initial={{ scale: 0, rotate: -35, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 0.9 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <LotusBloomSVG />
      </motion.div>

      <motion.div
        className="floral-bloom floral-bloom--top-right"
        initial={{ scale: 0, rotate: 35, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 0.9 }}
        transition={{ duration: 1.15, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <LotusBloomSVG />
      </motion.div>

      {/* Radial Burst of Rose & Gold Petals */}
      <div className="petal-burst-origin">
        {PETALS.map((p) => (
          <motion.span
            key={p.id}
            className={`burst-petal ${p.isGold ? 'burst-petal--gold' : 'burst-petal--crimson'}`}
            initial={{ x: 0, y: 0, scale: 0.2, opacity: 0, rotate: 0 }}
            animate={{
              x: p.endX,
              y: p.endY,
              scale: [0.2, p.scale, p.scale * 0.85],
              opacity: [0, 0.95, 0],
              rotate: p.rotate,
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ))}
      </div>

      {/* Continuous Falling Golden Sprinkles */}
      {SPRINKLES.map((s) => (
        <motion.span
          key={s.id}
          className="golden-sprinkle"
          style={{
            left: `${s.leftPct}%`,
            width: s.size,
            height: s.size,
          }}
          initial={{ y: '-8vh', x: 0, opacity: 0, scale: 0.5 }}
          animate={{
            y: '108vh',
            x: [0, s.driftX, -s.driftX * 0.5],
            opacity: [0, 0.95, 0.85, 0],
            scale: [0.5, 1.15, 0.8],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

function LotusBloomSVG() {
  return (
    <svg viewBox="0 0 120 120" fill="none" className="floral-bloom__svg">
      <defs>
        <linearGradient id="bloomGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF4E5" />
          <stop offset="50%" stopColor="#E8C879" />
          <stop offset="100%" stopColor="#C49A45" />
        </linearGradient>
      </defs>
      <g stroke="url(#bloomGold)" strokeWidth="1.2">
        <path d="M60 12 C72 34, 72 52, 60 66 C48 52, 48 34, 60 12 Z" fill="rgba(139, 20, 37, 0.45)" />
        <path d="M60 66 C42 52, 28 38, 22 22 C38 28, 52 42, 60 66 Z" fill="rgba(196, 154, 69, 0.18)" />
        <path d="M60 66 C78 52, 92 38, 98 22 C82 28, 68 42, 60 66 Z" fill="rgba(196, 154, 69, 0.18)" />
        <path d="M60 68 C36 66, 20 56, 12 44 C28 46, 46 54, 60 68 Z" fill="rgba(101, 13, 24, 0.55)" />
        <path d="M60 68 C84 66, 100 56, 108 44 C92 46, 74 54, 60 68 Z" fill="rgba(101, 13, 24, 0.55)" />
        <circle cx="60" cy="64" r="5" fill="#E8C879" />
      </g>
    </svg>
  );
}

export default FloralSprinklesBurst;
