import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { FloralCrest } from './FloralCrest';
import { FloralSprinklesBurst } from './FloralSprinklesBurst';

/**
 * Two-stage Royal Ribbon-Knot Invitation Opening:
 * Stage 1: Displays photo-6 wrapped by ONLY a horizontal crimson & gold silk ribbon
 *          with a sculpted bow & knot (no vertical ribbon, no P & H text).
 * Stage 2: On tap, starts the compulsory song, unties the knot, bursts flowers &
 *          golden sprinkles, puts a bold glowing spotlight on the Wedding Date
 *          (09 · DECEMBER · 2027), and automatically advances with zero button clicks.
 */
export function SaveTheDate({
  config,
  isUntying,
  dateRevealed,
  onRevealDate,
}) {
  const photos = config.galleryPhotos || [];
  const tapPhoto = photos.find((p) => p.id === 'photo-6') || photos[5] || photos[0];
  const leftPhoto = photos.find((p) => p.id === 'photo-1') || photos[0];
  const rightPhoto = photos.find((p) => p.id === 'photo-5') || photos[4] || photos[photos.length - 1];

  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 12, y: ny * 9 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <>
      <FloralSprinklesBurst active={dateRevealed} />

      <div
        className="save-the-date-stage perspective-1000"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <AnimatePresence mode="wait">
          {!dateRevealed ? (
            <motion.div
              key="stage-ribbon-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="intro-tap-stage"
            >
              <div className="std-crest-row js-intro-crest">
                <FloralCrest monogram={config.couple.monogram} size={70} />
              </div>

              <p className="std-pretitle js-intro-pretitle">
                {config.copy.opening.preTitle}
              </p>

              <h1 className="std-couple-names js-intro-names text-gold-gradient">
                <span>{config.couple.groom.firstName}</span>
                <span className="std-ampersand">&amp;</span>
                <span>{config.couple.bride.firstName}</span>
              </h1>

              {/* Sealed Horizontal-Ribbon Card featuring photo-6 */}
              {tapPhoto && (
                <motion.button
                  type="button"
                  onClick={onRevealDate}
                  whileHover={!isUntying ? { scale: 1.015 } : undefined}
                  whileTap={!isUntying ? { scale: 0.98 } : undefined}
                  className="ribbon-card-btn js-intro-first-photo"
                  aria-label="Tap the ribbon bow to untie and reveal our wedding date"
                >
                  <div className="ribbon-card-frame glow-card-border">
                    <img
                      src={tapPhoto.src}
                      alt={tapPhoto.alt}
                      className="ribbon-card-img"
                    />

                    <motion.div
                      className="silk-ribbon-half silk-ribbon-half--left"
                      animate={
                        isUntying
                          ? { x: '-110%', opacity: 0 }
                          : { x: '0%', opacity: 1 }
                      }
                      transition={{ duration: 0.62, delay: 0.14, ease: [0.4, 0, 0.2, 1] }}
                      aria-hidden="true"
                    >
                      <span className="silk-ribbon-sheen" />
                    </motion.div>

                    <motion.div
                      className="silk-ribbon-half silk-ribbon-half--right"
                      animate={
                        isUntying
                          ? { x: '110%', opacity: 0 }
                          : { x: '0%', opacity: 1 }
                      }
                      transition={{ duration: 0.62, delay: 0.14, ease: [0.4, 0, 0.2, 1] }}
                      aria-hidden="true"
                    >
                      <span className="silk-ribbon-sheen" />
                    </motion.div>

                    {/* Proper Sculpted Silk Bow & Pleated Knot (No P & H text) */}
                    <div className="ribbon-bow-svg-wrap" aria-hidden="true">
                      <svg
                        viewBox="0 0 220 140"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="ribbon-bow-svg"
                      >
                        <defs>
                          <linearGradient id="silkCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#CC223A" />
                            <stop offset="48%" stopColor="#8B1425" />
                            <stop offset="100%" stopColor="#4F0912" />
                          </linearGradient>
                          <linearGradient id="silkShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#9E182B" />
                            <stop offset="100%" stopColor="#450710" />
                          </linearGradient>
                          <linearGradient id="knotSilk" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#D62942" />
                            <stop offset="50%" stopColor="#8B1425" />
                            <stop offset="100%" stopColor="#560A14" />
                          </linearGradient>
                          <linearGradient id="bowGold" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FFF4E5" />
                            <stop offset="50%" stopColor="#E8C879" />
                            <stop offset="100%" stopColor="#C49A45" />
                          </linearGradient>
                        </defs>

                        {/* Left Flowing Tail */}
                        <motion.g
                          animate={
                            isUntying
                              ? { x: -58, y: 18, rotate: 28, opacity: 0 }
                              : { x: 0, y: 0, rotate: 0, opacity: 1 }
                          }
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: '104px 68px' }}
                        >
                          <path
                            d="M104 68 C86 88, 66 108, 42 128 L64 120 L74 134 C88 110, 97 90, 108 72 Z"
                            fill="url(#silkShadow)"
                            stroke="url(#bowGold)"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                        </motion.g>

                        {/* Right Flowing Tail */}
                        <motion.g
                          animate={
                            isUntying
                              ? { x: 58, y: 18, rotate: -28, opacity: 0 }
                              : { x: 0, y: 0, rotate: 0, opacity: 1 }
                          }
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: '116px 68px' }}
                        >
                          <path
                            d="M116 68 C134 88, 154 108, 178 128 L156 120 L146 134 C132 110, 123 90, 112 72 Z"
                            fill="url(#silkShadow)"
                            stroke="url(#bowGold)"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                        </motion.g>

                        {/* Left Bow Loop */}
                        <motion.g
                          animate={
                            isUntying
                              ? { x: -54, scaleX: 0.42, rotate: -22, opacity: 0 }
                              : { x: 0, scaleX: 1, rotate: 0, opacity: 1 }
                          }
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: '105px 60px' }}
                        >
                          <path
                            d="M106 56 C82 20, 22 14, 16 48 C11 76, 48 86, 106 66 Z"
                            fill="url(#silkCrimson)"
                            stroke="url(#bowGold)"
                            strokeWidth="2.4"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M96 58 C68 40, 42 40, 30 49 C42 58, 68 62, 96 62 Z"
                            fill="rgba(40, 5, 10, 0.42)"
                          />
                        </motion.g>

                        {/* Right Bow Loop */}
                        <motion.g
                          animate={
                            isUntying
                              ? { x: 54, scaleX: 0.42, rotate: 22, opacity: 0 }
                              : { x: 0, scaleX: 1, rotate: 0, opacity: 1 }
                          }
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: '115px 60px' }}
                        >
                          <path
                            d="M114 56 C138 20, 198 14, 204 48 C209 76, 172 86, 114 66 Z"
                            fill="url(#silkCrimson)"
                            stroke="url(#bowGold)"
                            strokeWidth="2.4"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M124 58 C152 40, 178 40, 190 49 C178 58, 152 62, 124 62 Z"
                            fill="rgba(40, 5, 10, 0.42)"
                          />
                        </motion.g>

                        {/* Center Cinched Silk Knot */}
                        <motion.g
                          animate={
                            isUntying
                              ? { scale: 0.5, opacity: 0 }
                              : { scale: 1, opacity: 1 }
                          }
                          transition={{ duration: 0.4, ease: 'easeOut' }}
                          style={{ transformOrigin: '110px 61px' }}
                        >
                          <path
                            d="M99 47 C107 43, 113 43, 121 47 C124 56, 124 66, 121 75 C113 79, 107 79, 99 75 C96 66, 96 56, 99 47 Z"
                            fill="url(#knotSilk)"
                            stroke="url(#bowGold)"
                            strokeWidth="2.4"
                          />
                          <path
                            d="M100 54 Q110 58 120 54"
                            stroke="rgba(255, 244, 229, 0.42)"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                          />
                          <path
                            d="M100 67 Q110 63 120 67"
                            stroke="rgba(255, 244, 229, 0.32)"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                          />
                        </motion.g>
                      </svg>

                      {/* Animated Pointing Hand Tap Cue right on the Bow Knot */}
                      {!isUntying && (
                        <motion.div
                          className="bow-tap-hand"
                          animate={{
                            x: [0, -4, 0],
                            y: [0, -5, 0],
                            scale: [1, 0.94, 1],
                          }}
                          transition={{
                            duration: 1.45,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        >
                          <span className="bow-tap-ripple" />
                          <svg
                            viewBox="0 0 64 64"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="bow-tap-hand__svg"
                          >
                            <path
                              d="M20 12 C20 9.5 23.5 8 25.5 10.2 L33.5 23.5 C34.8 22.4 37.2 22.8 38.4 24.8 C40 24.2 42.3 25 43.3 27 C45.2 26.8 47.4 28.4 48 31.2 L49.4 38.2 C50.6 44.2 47.6 50.8 41.5 53.6 C35.8 56.2 29 54.4 25.4 49.6 L15.8 36.8 C14.2 34.6 15.2 31.5 17.8 31 C19.5 30.6 21.2 31.5 22.4 33 L24.5 35.6 L19.8 14.5 C19.6 13.6 19.7 12.7 20 12 Z"
                              fill="#FFF4E5"
                              stroke="#18090D"
                              strokeWidth="3.2"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </motion.div>
                      )}
                    </div>

                    <motion.div
                      className="intro-tap-overlay-pill"
                      animate={isUntying ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Sparkles size={14} aria-hidden="true" />
                      <span>{config.copy.opening.tapPrompt}</span>
                    </motion.div>
                  </div>
                </motion.button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="stage-card-opened"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.38 }}
              className="intro-announced-stage perspective-1000"
            >
              {/* 3D Gatefold Card Opening Doors */}
              <div className="gatefold-doors-wrap" aria-hidden="true">
                <motion.div
                  className="gatefold-door gatefold-door--left"
                  initial={{ rotateY: 0, opacity: 1 }}
                  animate={{ rotateY: -108, opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.div
                  className="gatefold-door gatefold-door--right"
                  initial={{ rotateY: 0, opacity: 1 }}
                  animate={{ rotateY: 108, opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              {/* Unmistakable Highlighted Wedding Date Spotlight First */}
              <motion.div
                initial={{ opacity: 0, scale: 0.82, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="date-spotlight-hero luxury-glass glow-card-border"
              >
                <span className="date-spotlight__eyebrow text-gold-shimmer">
                  {config.copy.opening.saveTheDate}
                </span>

                <div className="date-spotlight__calendar" aria-label={config.wedding.dateLong}>
                  <motion.span
                    className="date-spotlight__day text-gold-shimmer"
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{ scale: [0.75, 1.06, 1], opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.35 }}
                  >
                    09
                  </motion.span>
                  <div className="date-spotlight__month-year">
                    <span className="date-spotlight__month">DECEMBER</span>
                    <span className="date-spotlight__year">2027</span>
                  </div>
                </div>

                <p className="date-spotlight__weekday">
                  {config.wedding.dateLong} · {config.wedding.timeDisplay}
                </p>
              </motion.div>

              {/* Couple Names */}
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="std-couple-names std-couple-names--compact text-gold-gradient"
              >
                <span>{config.couple.groom.firstName}</span>
                <span className="std-ampersand">&amp;</span>
                <span>{config.couple.bride.firstName}</span>
              </motion.h1>

              {/* 3 Distinct Uncropped Photos */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="intro-album-showcase"
                style={{
                  transform: `rotateY(${parallax.x * 0.25}deg) rotateX(${-parallax.y * 0.25}deg)`,
                }}
              >
                {leftPhoto && (
                  <div className="intro-photo-card intro-photo-card--side">
                    <div className="intro-photo-hug-frame">
                      <img
                        src={leftPhoto.src}
                        alt={leftPhoto.alt}
                        className="intro-photo-hug-img"
                      />
                    </div>
                  </div>
                )}

                {tapPhoto && (
                  <div className="intro-photo-card intro-photo-card--center">
                    <div className="intro-photo-hug-frame intro-photo-hug-frame--hero">
                      <img
                        src={tapPhoto.src}
                        alt={tapPhoto.alt}
                        className="intro-photo-hug-img intro-photo-hug-img--hero"
                      />
                    </div>
                  </div>
                )}

                {rightPhoto && (
                  <div className="intro-photo-card intro-photo-card--side">
                    <div className="intro-photo-hug-frame">
                      <img
                        src={rightPhoto.src}
                        alt={rightPhoto.alt}
                        className="intro-photo-hug-img"
                      />
                    </div>
                  </div>
                )}
              </motion.div>

              <p className="std-city" style={{ marginTop: '0.1rem' }}>
                {config.venue.name} · {config.wedding.city}
              </p>

              <div className="auto-advance-bar-wrap">
                <div className="auto-advance-track">
                  <motion.div
                    className="auto-advance-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 4.8, delay: 0.2, ease: 'linear' }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default SaveTheDate;
