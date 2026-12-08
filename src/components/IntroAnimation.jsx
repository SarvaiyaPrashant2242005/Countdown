import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { LuxuryScene3D } from './Scene3D';
import { SaveTheDate } from './SaveTheDate';

const UNTYING_DURATION_MS = 720;
const AUTO_ADVANCE_MS = 5000;

/**
 * IntroAnimation orchestrates the horizontal ribbon-bow untie opening:
 * 1. Initial load: Royal Red & Gold backdrop + golden particles + photo-6 wrapped in horizontal silk bow.
 * 2. On tap: Starts compulsory song immediately, animates knot/bow untying for 720ms,
 *    then swings open the royal card, bursts flowers & sprinkles, announces the wedding date,
 *    and automatically advances to the live countdown.
 */
export function IntroAnimation({
  config,
  onRevealDate,
  onComplete,
}) {
  const overlayRef = useRef(null);
  const ambientRef = useRef(null);
  const particlesRef = useRef(null);
  const flashRef = useRef(null);
  const untieTimerRef = useRef(null);
  const [isUntying, setIsUntying] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const crestPaths = overlayRef.current?.querySelectorAll('.crest-draw') || [];
      crestPaths.forEach((path) => {
        if (typeof path.getTotalLength === 'function') {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        }
      });

      gsap.set('.js-intro-crest', { opacity: 0, scale: 0.85 });
      gsap.set('.js-intro-pretitle', { opacity: 0, y: 10 });
      gsap.set('.js-intro-names', { opacity: 0, y: 16 });
      gsap.set('.js-intro-first-photo', { opacity: 0, y: 20, scale: 0.95 });
      gsap.set(particlesRef.current, { opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.to(ambientRef.current, { opacity: 1, duration: 0.85 }, 0.05)
        .to(particlesRef.current, { opacity: 1, duration: 1.0 }, 0.1)
        .to('.js-intro-crest', { opacity: 1, scale: 1, duration: 0.6 }, 0.2)
        .to(
          crestPaths,
          { strokeDashoffset: 0, duration: 0.95, stagger: 0.04, ease: 'power2.inOut' },
          0.2
        )
        .to('.js-intro-pretitle', { opacity: 1, y: 0, duration: 0.45 }, 0.35)
        .to('.js-intro-names', { opacity: 1, y: 0, duration: 0.65 }, 0.45)
        .to('.js-intro-first-photo', { opacity: 1, y: 0, scale: 1, duration: 0.8 }, 0.6);
    }, overlayRef);

    return () => {
      ctx.revert();
      if (untieTimerRef.current) window.clearTimeout(untieTimerRef.current);
    };
  }, []);

  // Automatically advance to the main wedding countdown after announcing the date
  useEffect(() => {
    if (!dateRevealed) return undefined;

    const timer = window.setTimeout(() => {
      onComplete({ phase: 'starting' });

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete({ phase: 'done' });
        },
      });

      tl.to(flashRef.current, { opacity: 1, duration: 0.38, ease: 'power2.out' })
        .to(
          '.save-the-date-stage',
          { scale: 1.04, opacity: 0, duration: 0.6, ease: 'power3.inOut' },
          0.06
        )
        .to(
          overlayRef.current,
          { opacity: 0, duration: 0.55, ease: 'power2.inOut' },
          0.38
        );
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timer);
  }, [dateRevealed, onComplete]);

  const handleRevealDateClick = () => {
    if (isUntying || dateRevealed) return;

    // Start compulsory song synchronously inside the user tap gesture
    onRevealDate();
    setIsUntying(true);

    untieTimerRef.current = window.setTimeout(() => {
      setDateRevealed(true);
      gsap.fromTo(
        flashRef.current,
        { opacity: 0 },
        { opacity: 0.72, duration: 0.35, yoyo: true, repeat: 1, ease: 'power2.out' }
      );
    }, UNTYING_DURATION_MS);
  };

  return (
    <section
      ref={overlayRef}
      className="intro-overlay"
      aria-label="Save The Date Opening Experience"
    >
      <div ref={ambientRef} className="intro-ambient-glow" aria-hidden="true" />
      <div className="royal-pattern-overlay scene3d-wrapper" aria-hidden="true" />
      <div ref={particlesRef} className="scene3d-wrapper" aria-hidden="true">
        <LuxuryScene3D variant="opening" />
      </div>
      <div className="intro-vignette" aria-hidden="true" />
      <div className="film-grain scene3d-wrapper" aria-hidden="true" />
      <div ref={flashRef} className="intro-curtain-flash" aria-hidden="true" />

      <SaveTheDate
        config={config}
        isUntying={isUntying}
        dateRevealed={dateRevealed}
        onRevealDate={handleRevealDateClick}
      />
    </section>
  );
}

export default IntroAnimation;
