import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { LuxuryScene3D } from './Scene3D';
import { FloralCrest } from './FloralCrest';

export function FinalCelebration({ config, onReplayIntro }) {
  return (
    <section className="deck-slide final-section">
      <LuxuryScene3D variant="final" />

      <div className="deck-slide__inner final-content">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85 }}
        >
          <FloralCrest monogram={config.couple.monogram} size={108} />
        </motion.div>

        <span className="section-eyebrow">{config.copy.final.eyebrow}</span>

        <h2 className="final-heading text-gold-shimmer">
          {config.copy.final.heading}
        </h2>

        <p className="final-names">
          {config.couple.groom.firstName}{' '}
          <span style={{ color: '#E8C879', fontStyle: 'italic' }}>&amp;</span>{' '}
          {config.couple.bride.firstName}
        </p>

        <p className="final-date">
          {config.wedding.dateDisplay} · {config.wedding.city}
        </p>

        <p className="section-subtitle" style={{ maxWidth: '540px' }}>
          {config.copy.final.rsvpNote}
        </p>

        <div className="final-actions">
          <button type="button" className="btn-ghost-gold" onClick={onReplayIntro}>
            <RotateCcw size={15} aria-hidden="true" />
            <span>Replay Save The Date</span>
          </button>
        </div>

        <p
          style={{
            marginTop: '0.75rem',
            fontSize: '0.74rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'rgba(255, 244, 229, 0.5)',
          }}
        >
          {config.couple.hashtag}
        </p>
      </div>
    </section>
  );
}

export default FinalCelebration;
