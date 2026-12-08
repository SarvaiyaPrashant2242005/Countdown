import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  ExternalLink,
  Gem,
  MapPin,
  Music,
  Sparkles,
  Wine,
} from 'lucide-react';

const ICON_MAP = {
  sparkles: Sparkles,
  music: Music,
  rings: Gem,
  champagne: Wine,
};

export function WeddingDetails({ config }) {
  const { wedding, venue, events, copy } = config;

  return (
    <section id="details" className="deck-slide details-deck-section">
      <div className="deck-slide__inner details-deck-inner">
        <div className="section-header section-header--compact">
          <span className="section-eyebrow">{copy.details.eyebrow}</span>
          <h2 className="section-title text-gold-gradient">{copy.details.heading}</h2>
        </div>

        {/* Main Venue & Date Showcase */}
        <div className="details-venue-hero details-venue-hero--compact luxury-glass glow-card-border">
          <div>
            <span className="story-date-pill">Wedding Ceremony &amp; Venue</span>
            <h3 className="details-venue-title">{venue.name}</h3>
            <p className="details-venue-sub">{venue.subName}</p>

            <div className="details-info-list">
              <div className="details-info-row">
                <Calendar size={17} className="details-info-icon" aria-hidden="true" />
                <span>{wedding.dateLong}</span>
              </div>
              <div className="details-info-row">
                <Clock size={17} className="details-info-icon" aria-hidden="true" />
                <span>{wedding.timeDisplay}</span>
              </div>
              <div className="details-info-row">
                <MapPin size={17} className="details-info-icon" aria-hidden="true" />
                <span>{venue.addressLines.join(' ')}</span>
              </div>
            </div>
          </div>

          <div className="details-cta-panel details-cta-panel--compact">
            <div>
              <p
                style={{
                  fontSize: '0.68rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#E8C879',
                  margin: '0 0 0.35rem',
                }}
              >
                Attire &amp; Hospitality
              </p>
              <p style={{ margin: '0 0 0.45rem', color: '#FFF4E5', fontSize: '0.9rem' }}>
                {venue.dressCode}
              </p>
              <p
                style={{
                  margin: 0,
                  color: 'rgba(255, 244, 229, 0.72)',
                  fontSize: '0.82rem',
                  lineHeight: 1.5,
                }}
              >
                {venue.hospitalityNote}
              </p>
            </div>

            <motion.a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="btn-view-location"
            >
              <MapPin size={16} aria-hidden="true" />
              <span>{copy.details.viewLocationLabel}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </motion.a>
          </div>
        </div>

        {/* Active Ceremony Card */}
        <div className={`events-grid ${events.length === 1 ? 'events-grid--single' : ''}`}>
          {events.map((ev) => {
            const IconComponent = ICON_MAP[ev.icon] || Sparkles;
            return (
              <article
                key={ev.id}
                className="event-card event-card--compact luxury-glass-dark glow-card-border"
              >
                <div className="event-card__header">
                  <div className="event-card__icon" aria-hidden="true">
                    <IconComponent size={18} />
                  </div>
                  <span className="event-card__date">{ev.date}</span>
                </div>

                <h3>{ev.title}</h3>

                <div className="event-card__meta">
                  <span>
                    <Clock size={13} style={{ color: '#E8C879' }} aria-hidden="true" />
                    {ev.time}
                  </span>
                  <span>
                    <MapPin size={13} style={{ color: '#E8C879' }} aria-hidden="true" />
                    {ev.location}
                  </span>
                </div>

                <p className="event-card__desc">{ev.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WeddingDetails;
