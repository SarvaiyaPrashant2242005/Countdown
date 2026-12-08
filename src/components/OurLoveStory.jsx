import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function OurLoveStory({ config }) {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const milestones = config.loveStory || [];

  return (
    <section id="story" className="story-section">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="section-header"
        >
          <span className="section-eyebrow">{config.copy.loveStory.eyebrow}</span>
          <h2 className="section-title text-gold-gradient">
            {config.copy.loveStory.heading}
          </h2>
        </motion.div>

        <div ref={timelineRef} className="story-timeline">
          <div className="story-spine-track" aria-hidden="true">
            <motion.div className="story-spine-fill" style={{ scaleY }} />
          </div>

          {milestones.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={item.id} className="story-item">
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -36 : 36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={isEven ? 'story-photo-col--left' : 'story-photo-col--right'}
                >
                  <div className="story-photo-frame glow-card-border">
                    <img
                      src={item.photo}
                      alt={item.title}
                      loading="lazy"
                      className="story-photo-img"
                    />
                  </div>
                </motion.div>

                <div className="story-node" aria-hidden="true">
                  <motion.span
                    className="story-node__dot"
                    initial={{ scale: 0.5, opacity: 0.3 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>

                <motion.article
                  initial={{ opacity: 0, x: isEven ? 36 : -36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`story-card luxury-glass glow-card-border ${
                    isEven ? 'story-card--right' : 'story-card--left'
                  }`}
                >
                  <span className="story-date-pill">{item.date}</span>
                  <h3>{item.title}</h3>
                  <p className="story-location">{item.location}</p>
                  <p className="story-desc">{item.description}</p>
                  {item.quote && <blockquote className="story-quote">{item.quote}</blockquote>}
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OurLoveStory;
