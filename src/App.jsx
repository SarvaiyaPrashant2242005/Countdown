import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';
import weddingConfig from './config/weddingConfig';
import { IntroAnimation } from './components/IntroAnimation';
import { WeddingCountdown } from './components/WeddingCountdown';
// import { CouplePhotoGallery } from './components/CouplePhotoGallery';
// import { WeddingDetails } from './components/WeddingDetails';
// import { FinalCelebration } from './components/FinalCelebration';
import { MusicPlayer } from './components/MusicPlayer';

const SLIDES = [
  { id: 'countdown', label: 'Countdown', durationMs: null },
  /*
  { id: 'gallery', label: 'Gallery', durationMs: null }, // advances on photo reel completion
  { id: 'details', label: 'Venue', durationMs: 7500 },
  { id: 'final', label: 'Celebrate', durationMs: null }, // rests gracefully at finale
  */
];

const slideVariants = {
  enter: (dir) => ({
    x: dir >= 0 ? '-88%' : '88%',
    opacity: 0,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir >= 0 ? '88%' : '-88%',
    opacity: 0,
  }),
};

export function App() {
  const musicPlayerRef = useRef(null);
  const touchStartX = useRef(null);

  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);

  useEffect(() => {
    document.title = `${weddingConfig.couple.groom.firstName} & ${weddingConfig.couple.bride.firstName} — Save The Date | Royal Wedding Invitation`;
  }, []);

  // Zero vertical scroll across the entire app
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleRevealDate = useCallback(() => {
    musicPlayerRef.current?.start();
  }, []);

  const handleIntroComplete = useCallback(({ phase }) => {
    if (phase === 'starting') {
      musicPlayerRef.current?.start();
      return;
    }

    if (phase === 'done') {
      setSlideIndex(0);
      setSlideDir(1);
      setShowIntro(false);
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroKey((k) => k + 1);
    setSlideIndex(0);
    setShowIntro(true);
  }, []);

  const goToSlide = useCallback(
    (nextIdx) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIdx));
      if (clamped === slideIndex) return;
      setSlideDir(clamped > slideIndex ? 1 : -1);
      setSlideIndex(clamped);
    },
    [slideIndex]
  );

  const goNextSlide = useCallback(() => {
    if (slideIndex < SLIDES.length - 1) {
      setSlideDir(1);
      setSlideIndex((i) => i + 1);
    }
  }, [slideIndex]);

  const goPrevSlide = useCallback(() => {
    if (slideIndex > 0) {
      setSlideDir(-1);
      setSlideIndex((i) => i - 1);
    }
  }, [slideIndex]);

  // Automatic horizontal right-swipe progression when multiple slides are active
  useEffect(() => {
    if (showIntro) return undefined;
    const active = SLIDES[slideIndex];
    if (!active?.durationMs) return undefined;

    const timer = window.setTimeout(() => {
      goNextSlide();
    }, active.durationMs);

    return () => window.clearTimeout(timer);
  }, [goNextSlide, showIntro, slideIndex]);

  const handleDeckTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleDeckTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 55) {
      if (delta > 0) goNextSlide();
      else goPrevSlide();
    }
    touchStartX.current = null;
  };

  const currentSlide = SLIDES[slideIndex];

  return (
    <div className="wedding-app">
      {showIntro && (
        <IntroAnimation
          key={introKey}
          config={weddingConfig}
          onRevealDate={handleRevealDate}
          onComplete={handleIntroComplete}
        />
      )}

      {!showIntro && (
        <header className="story-header-bar">
          {SLIDES.length > 1 && (
            <div className="story-progress-row" role="tablist" aria-label="Invitation story sections">
              {SLIDES.map((s, idx) => {
                const isPast = idx < slideIndex;
                const isActive = idx === slideIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goToSlide(idx)}
                    className="story-progress-pill"
                    aria-label={`Go to ${s.label}`}
                  >
                    <span
                      className={`story-progress-fill ${
                        isPast
                          ? 'story-progress-fill--done'
                          : isActive
                            ? 'story-progress-fill--active'
                            : ''
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}

          <nav className="top-nav" aria-label="Wedding sections navigation">
            <span className="top-nav__brand">{weddingConfig.couple.monogram}</span>

            <div className="top-nav__links">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`top-nav__link top-nav__link-btn ${
                    idx === slideIndex ? 'top-nav__link--active' : ''
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="top-nav__replay"
              onClick={handleReplayIntro}
              title="Replay Save The Date opening"
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>Replay</span>
            </button>
          </nav>
        </header>
      )}

      {/* Full-Viewport Zero-Scroll Deck */}
      <main
        className="story-deck-viewport"
        aria-hidden={showIntro}
        onTouchStart={handleDeckTouchStart}
        onTouchEnd={handleDeckTouchEnd}
      >
        <AnimatePresence mode="wait" custom={slideDir}>
          <motion.div
            key={currentSlide.id}
            custom={slideDir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="story-deck-motion-wrap"
          >
            {currentSlide.id === 'countdown' && (
              <WeddingCountdown config={weddingConfig} />
            )}
            {/*
            {currentSlide.id === 'gallery' && (
              <CouplePhotoGallery
                config={weddingConfig}
                onReelComplete={goNextSlide}
              />
            )}
            {currentSlide.id === 'details' && (
              <WeddingDetails config={weddingConfig} />
            )}
            {currentSlide.id === 'final' && (
              <FinalCelebration
                config={weddingConfig}
                onReplayIntro={handleReplayIntro}
              />
            )}
            */}
          </motion.div>
        </AnimatePresence>

        {/*
        {!showIntro && SLIDES.length > 1 && (
          <>
            {slideIndex > 0 && (
              <button
                type="button"
                className="deck-nav-chevron deck-nav-chevron--prev"
                onClick={goPrevSlide}
                aria-label="Previous section"
              >
                <ChevronLeft size={20} />
              </button>
            )}
            {slideIndex < SLIDES.length - 1 && (
              <button
                type="button"
                className="deck-nav-chevron deck-nav-chevron--next"
                onClick={goNextSlide}
                aria-label="Next section"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </>
        )}
        */}
      </main>

      <MusicPlayer ref={musicPlayerRef} config={weddingConfig} />
    </div>
  );
}

export default App;
