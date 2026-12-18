import React from 'react';
import { Flame, MapPin, Clock, Sparkles } from 'lucide-react';

export default function HeroSection({ featuredEvent, onSelectEvent, onOpenSubmit }) {
  return (
    <section
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
        gap: 28,
        alignItems: 'center',
        padding: '26px 0 18px',
      }}
    >
      {/* Left Headline Column */}
      <div style={{ position: 'relative', paddingRight: 12 }}>
        <h2
          className="font-display"
          style={{
            margin: 0,
            fontSize: 'clamp(2.4rem, 4.4vw, 3.6rem)',
            lineHeight: 0.98,
            fontWeight: 700,
            textTransform: 'uppercase',
            color: 'var(--ink)',
          }}
        >
          CAMPUS EVENTS &amp;
          <br />
          NEWS WITH A <span className="highlight-twist">TWIST</span>
        </h2>

        <p
          style={{
            margin: '14px 0 18px',
            fontSize: 16,
            lineHeight: 1.5,
            color: 'var(--ink-muted)',
            maxWidth: 440,
            fontWeight: 500,
          }}
        >
          Your unfiltered college newsroom. No accounts, no logins, no fuss. Just
          find what&apos;s near you and show up!
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button
            onClick={onOpenSubmit}
            className="btn-highlight"
            style={{
              padding: '9px 16px',
              borderRadius: 4,
              fontSize: 13.5,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Sparkles size={15} />
            Got Gossip or an Event? Share it!
          </button>
          <span
            className="font-hand"
            style={{ fontSize: 19, color: 'var(--ink-muted)', transform: 'rotate(-2deg)' }}
          >
            ← 100% anonymous &amp; instant tip line
          </span>
        </div>

        {/* Hand-drawn Ink Arrows SVG */}
        <svg
          width="92"
          height="74"
          viewBox="0 0 92 74"
          fill="none"
          style={{
            position: 'absolute',
            right: -12,
            top: 24,
            opacity: 0.72,
            pointerEvents: 'none',
          }}
          className="hero-arrows"
        >
          <path
            d="M10 14 C 35 4, 62 12, 82 22"
            stroke="#1a1816"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M73 16 L 83 22 L 75 28"
            stroke="#1a1816"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M6 48 C 34 56, 58 56, 84 44"
            stroke="#1a1816"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M75 40 L 85 44 L 78 52"
            stroke="#1a1816"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Right Featured Polaroid Collage */}
      {featuredEvent && (
        <div
          onClick={() => onSelectEvent(featuredEvent)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onSelectEvent(featuredEvent)}
          style={{
            position: 'relative',
            background: '#faf6ec',
            border: '2px solid var(--border-ink)',
            padding: 12,
            boxShadow: '7px 8px 0 rgba(26,24,22,0.2)',
            transform: 'rotate(0.7deg)',
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
          }}
        >
          <div className="corner-tape-tl" />
          <div className="corner-tape-tr" />

          {/* Top Torn Paper Header */}
          <div
            style={{
              background: '#f2e8d2',
              border: '1px solid var(--border-ink)',
              padding: '7px 12px',
              marginBottom: 10,
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11,
                fontWeight: 800,
                color: 'var(--accent-red)',
                letterSpacing: '0.05em',
              }}
            >
              <Flame size={13} fill="currentColor" />
              THIS WEEK&apos;S MAIN EVENT:
            </div>
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(1.35rem, 2.3vw, 1.85rem)',
                fontWeight: 700,
                lineHeight: 1.05,
                textTransform: 'uppercase',
              }}
            >
              {featuredEvent.title}
            </div>
          </div>

          {/* Photo Frame */}
          <div
            style={{
              position: 'relative',
              height: 225,
              overflow: 'hidden',
              border: '1.5px solid var(--border-ink)',
              background: '#d9ceb8',
            }}
          >
            {featuredEvent.image ? (
              <img
                src={featuredEvent.image}
                alt={featuredEvent.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 24,
                  textAlign: 'center',
                  background: 'repeating-linear-gradient(45deg, #f3ede0, #f3ede0 12px, #e9dfc9 12px, #e9dfc9 24px)',
                }}
              >
                <span className="font-display" style={{ fontSize: 26 }}>
                  {featuredEvent.title}
                </span>
              </div>
            )}

            {/* Torn Paper Tag Overlays on Bottom Left */}
            <div
              style={{
                position: 'absolute',
                left: 10,
                bottom: 10,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 4,
              }}
            >
              <span
                className="font-mono-zine"
                style={{
                  background: '#fbf8f1',
                  border: '1px solid var(--border-ink)',
                  padding: '2px 8px',
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  boxShadow: '2px 2px 0 rgba(0,0,0,0.2)',
                }}
              >
                <Clock size={11} />
                {featuredEvent.dateTime}
              </span>
              <span
                className="font-mono-zine"
                style={{
                  background: '#fbf8f1',
                  border: '1px solid var(--border-ink)',
                  padding: '2px 8px',
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  boxShadow: '2px 2px 0 rgba(0,0,0,0.2)',
                }}
              >
                <MapPin size={11} />
                {featuredEvent.location}
              </span>
              {featuredEvent.highlights && (
                <span
                  className="font-mono-zine"
                  style={{
                    background: 'var(--highlighter)',
                    border: '1px solid var(--border-ink)',
                    padding: '2px 8px',
                    fontSize: 10.5,
                    fontWeight: 700,
                    boxShadow: '2px 2px 0 rgba(0,0,0,0.2)',
                  }}
                >
                  {featuredEvent.highlights}
                </span>
              )}
            </div>

            {/* Bottom Right Stamp */}
            <div
              className="font-display"
              style={{
                position: 'absolute',
                right: 10,
                bottom: 10,
                background: '#fbf8f1',
                border: '1.5px solid var(--border-ink)',
                padding: '4px 10px',
                fontSize: 12,
                fontWeight: 700,
                transform: 'rotate(-2deg)',
                boxShadow: '2px 2px 0 rgba(0,0,0,0.22)',
              }}
            >
              NO REGISTRATION • JUST DROP BY!
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
