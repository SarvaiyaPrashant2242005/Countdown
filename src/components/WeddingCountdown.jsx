import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Sparkles } from 'lucide-react';
import { LuxuryScene3D } from './Scene3D';
import {
  formatISTClock,
  getTimeRemainingIST,
  padTwo,
} from '../utils/countdownTime';

function TiltCountdownCard({ value, label, index }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const displayValue = label === 'Days' ? String(value).padStart(2, '0') : padTwo(value);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1000"
    >
      <div
        className="countdown-card glow-card-border"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <div className="countdown-card__halo" aria-hidden="true" />
        <div className="countdown-card__digits">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={displayValue}
              initial={{ y: 20, opacity: 0, filter: 'blur(4px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: -20, opacity: 0, filter: 'blur(4px)' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="countdown-digit-value"
            >
              {displayValue}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="countdown-card__rule" aria-hidden="true" />
        <div className="countdown-card__label">{label}</div>
      </div>
    </motion.div>
  );
}

export function WeddingCountdown({ config }) {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemainingIST(config.wedding.targetDateIST)
  );
  const [istClock, setIstClock] = useState(() => formatISTClock(new Date()));

  useEffect(() => {
    const updateTick = () => {
      setTimeLeft(getTimeRemainingIST(config.wedding.targetDateIST));
      setIstClock(formatISTClock(new Date()));
    };

    updateTick();
    const timer = window.setInterval(updateTick, 1000);
    return () => window.clearInterval(timer);
  }, [config.wedding.targetDateIST]);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="deck-slide countdown-section">
      <LuxuryScene3D variant="countdown" />

      <div className="deck-slide__inner countdown-hero-card">
        <div className="countdown-couple-pill">
          <span>{config.couple.groom.firstName}</span>
          <span aria-hidden="true">·</span>
          <span>{config.couple.bride.firstName}</span>
        </div>

        <div className="section-header section-header--compact">
          <span className="section-eyebrow">{config.copy.countdown.eyebrow}</span>
          <h2 className="section-title text-gold-shimmer">
            {config.copy.countdown.heading}
          </h2>
          <p className="section-subtitle">{config.copy.countdown.subheading}</p>
        </div>

        {timeLeft.isCompleted ? (
          <div className="countdown-completed-banner luxury-glass glow-card-border">
            <Sparkles
              size={28}
              style={{ color: '#E8C879', marginBottom: '0.65rem' }}
              aria-hidden="true"
            />
            <h3 className="text-gold-shimmer">
              {config.copy.countdown.completedMessage}
            </h3>
            <p className="section-subtitle">
              {config.wedding.dateLong} · {config.venue.name}
            </p>
          </div>
        ) : (
          <div className="countdown-grid" role="timer" aria-live="polite">
            {units.map((unit, idx) => (
              <TiltCountdownCard
                key={unit.label}
                label={unit.label}
                value={unit.value}
                index={idx}
              />
            ))}
          </div>
        )}

        <div className="countdown-meta-bar luxury-glass-dark">
          <span>
            <strong>{config.wedding.dateLong}</strong> · {config.wedding.timeDisplay}
          </span>
          <span className="meta-divider" aria-hidden="true">
            |
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Clock size={14} style={{ color: '#E8C879' }} aria-hidden="true" />
            IST: <strong>{istClock}</strong>
          </span>
        </div>
      </div>
    </section>
  );
}

export default WeddingCountdown;
