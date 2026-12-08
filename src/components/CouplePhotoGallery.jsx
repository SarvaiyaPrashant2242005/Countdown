import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';

const PHOTO_INTERVAL_MS = 2600;

/**
 * Full-viewport zero-scroll Couple Photo Gallery Slide.
 * Automatically cycles through all couple photos with horizontal right-swipe transitions,
 * uncropped `object-fit: contain` framing, touch swipe, thumbnail filmstrip, and lightbox.
 * Calls `onReelComplete` after showing the final photo so the main deck advances automatically.
 */
export function CouplePhotoGallery({
  config,
  onReelComplete,
  onLightboxChange,
}) {
  const photos = config.galleryPhotos || [];
  const [slideIndex, setSlideIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);

  const [activeIndex, setActiveIndex] = useState(null);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef(null);
  const slideTouchStartX = useRef(null);

  const isOpen = activeIndex !== null;

  useEffect(() => {
    onLightboxChange?.(isOpen);
  }, [isOpen, onLightboxChange]);

  const nextSlide = useCallback(() => {
    if (!photos.length) return;
    setSlideDir(1);
    setSlideIndex((prev) => {
      if (prev >= photos.length - 1) {
        onReelComplete?.();
        return prev;
      }
      return prev + 1;
    });
  }, [onReelComplete, photos.length]);

  const prevSlide = useCallback(() => {
    if (!photos.length) return;
    setSlideDir(-1);
    setSlideIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  // Automatic photo reel progression (pauses while lightbox is open)
  useEffect(() => {
    if (isOpen || photos.length === 0) return undefined;
    const timer = window.setTimeout(() => {
      if (slideIndex >= photos.length - 1) {
        onReelComplete?.();
      } else {
        setSlideDir(1);
        setSlideIndex((prev) => prev + 1);
      }
    }, PHOTO_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [isOpen, onReelComplete, photos.length, slideIndex]);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
  }, [photos.length]);

  const showPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeLightbox, showNext, showPrev]);

  const handleLightboxTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleLightboxTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  const currentSlide = photos[slideIndex];
  const activePhoto = isOpen ? photos[activeIndex] : null;

  return (
    <section id="gallery" className="deck-slide gallery-section">
      <div className="deck-slide__inner gallery-deck-inner">
        <div className="section-header section-header--compact">
          <span className="section-eyebrow">{config.copy.gallery.eyebrow}</span>
          <h2 className="section-title text-gold-gradient">
            {config.copy.gallery.heading}
          </h2>
        </div>

        {currentSlide && (
          <div
            className="slideshow-shell slideshow-shell--deck luxury-glass glow-card-border"
            onTouchStart={(e) => {
              slideTouchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (slideTouchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - slideTouchStartX.current;
              if (Math.abs(delta) > 45) {
                e.stopPropagation();
                if (delta < 0) nextSlide();
                else prevSlide();
              }
              slideTouchStartX.current = null;
            }}
          >
            <div className="slideshow-stage">
              <button
                type="button"
                className="slideshow-arrow slideshow-arrow--prev"
                onClick={prevSlide}
                aria-label="Previous photograph"
              >
                <ChevronLeft size={20} />
              </button>

              <div
                role="button"
                tabIndex={0}
                className="slideshow-frame slideshow-frame--deck"
                onClick={() => {
                  setDirection(1);
                  setActiveIndex(slideIndex);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setDirection(1);
                    setActiveIndex(slideIndex);
                  }
                }}
                aria-label={`Expand ${currentSlide.caption} full screen`}
              >
                <AnimatePresence mode="wait" custom={slideDir}>
                  <motion.img
                    key={currentSlide.id}
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    custom={slideDir}
                    initial={{ opacity: 0, x: slideDir * -70, scale: 0.97 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: slideDir * 70, scale: 0.97 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="slideshow-img"
                  />
                </AnimatePresence>
              </div>

              <button
                type="button"
                className="slideshow-arrow slideshow-arrow--next"
                onClick={nextSlide}
                aria-label="Next photograph"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="slideshow-footer">
              <div className="slideshow-caption">
                <h3>{currentSlide.caption}</h3>
                <p>
                  {String(slideIndex + 1).padStart(2, '0')} /{' '}
                  {String(photos.length).padStart(2, '0')} · {currentSlide.moment}
                </p>
              </div>

              <button
                type="button"
                className="slideshow-ctrl-btn"
                onClick={() => {
                  setDirection(1);
                  setActiveIndex(slideIndex);
                }}
                aria-label="Open full-screen photo viewer"
              >
                <Expand size={15} />
              </button>
            </div>

            {/* 9-Photo Filmstrip Thumbnails */}
            <div className="gallery-filmstrip" role="tablist" aria-label="All couple photographs">
              {photos.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSlideDir(idx >= slideIndex ? 1 : -1);
                    setSlideIndex(idx);
                  }}
                  className={`gallery-filmstrip__item ${
                    idx === slideIndex ? 'gallery-filmstrip__item--active' : ''
                  }`}
                  aria-label={`Show ${p.caption}`}
                >
                  <img
                    src={p.src}
                    alt={p.alt}
                    style={{ objectPosition: p.objectPosition || 'center 20%' }}
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Click-to-expand Full-Screen Lightbox */}
      <AnimatePresence>
        {isOpen && activePhoto && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeLightbox}
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label="Couple photo full-screen viewer"
          >
            <div className="lightbox-topbar" onClick={(e) => e.stopPropagation()}>
              <span className="lightbox-counter">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="lightbox-icon-btn"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
              >
                <X size={20} />
              </button>
            </div>

            <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="lightbox-icon-btn lightbox-nav-desktop"
                onClick={showPrev}
                aria-label="Previous photograph"
              >
                <ChevronLeft size={22} />
              </button>

              <div className="lightbox-media-wrap">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activePhoto.id}
                    custom={direction}
                    initial={{ opacity: 0, x: direction * -48, scale: 0.97 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: direction * 48, scale: 0.97 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -55) showNext();
                      else if (info.offset.x > 55) showPrev();
                    }}
                    style={{ textAlign: 'center', cursor: 'grab' }}
                  >
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      className="lightbox-img"
                      draggable={false}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="lightbox-caption-bar">
                  <h4>{activePhoto.caption}</h4>
                  <p>{activePhoto.moment}</p>
                </div>
              </div>

              <button
                type="button"
                className="lightbox-icon-btn lightbox-nav-desktop"
                onClick={showNext}
                aria-label="Next photograph"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="lightbox-thumbs" onClick={(e) => e.stopPropagation()}>
              {photos.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => {
                    setDirection(idx >= activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                  }}
                  className={`lightbox-thumb ${
                    idx === activeIndex ? 'lightbox-thumb--active' : ''
                  }`}
                  aria-label={`View ${thumb.caption}`}
                >
                  <img
                    src={thumb.src}
                    alt=""
                    style={{ objectPosition: thumb.objectPosition || 'center 20%' }}
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default CouplePhotoGallery;
