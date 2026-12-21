import React from 'react';
import { MapPin, Play, Calendar, Music2, Sparkles } from 'lucide-react';

export default function EventCard({ event, onSelect }) {
  const tapeClass = `tape-${event.tapeColor || 'yellow'}`;
  const rotation = typeof event.rotation === 'number' ? event.rotation : -1;

  return (
    <article
      onClick={() => onSelect(event)}
      className="zine-card"
      style={{
        position: 'relative',
        padding: '12px 12px 14px',
        transform: `rotate(${rotation}deg)`,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: 300,
      }}
    >
      <div className={`tape-strip ${tapeClass}`} />

      {/* Top Media or Flyer Style */}
      {event.image && !event.isFlyer ? (
        <div
          style={{
            position: 'relative',
            height: 138,
            border: '1.5px solid var(--border-ink)',
            overflow: 'hidden',
            marginBottom: 10,
            background: '#ded5c3',
          }}
        >
          <img
            src={event.image}
            alt={event.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          {event.category === 'broadcast' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(26, 24, 22, 0.25)',
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  background: 'rgba(251, 248, 241, 0.92)',
                  border: '2px solid var(--border-ink)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Play size={18} fill="currentColor" />
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Torn-paper flyer layout when there is no image */
        <div
          style={{
            border: '1.5px dashed var(--border-ink)',
            background: '#f7f1e3',
            padding: '16px 12px',
            marginBottom: 10,
            textAlign: 'center',
            position: 'relative',
          }}
        >
          <Sparkles
            size={14}
            style={{ position: 'absolute', top: 6, left: 8, opacity: 0.6 }}
          />
          <div
            className="font-mono-zine"
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: 'var(--accent-red)',
              textTransform: 'uppercase',
              marginBottom: 4,
            }}
          >
            {event.category === 'gossip' ? '🤫 CAMPUS WORD / TIP' : '📌 POP-UP FLYER'}
          </div>
          <div
            className="font-display"
            style={{
              fontSize: 19,
              lineHeight: 1.1,
              fontWeight: 700,
              textTransform: 'uppercase',
            }}
          >
            {event.title}
          </div>
        </div>
      )}

      {/* Card Body */}
      <div style={{ flex: 1 }}>
        {(!event.isFlyer && event.image) && (
          <h3
            className="font-display"
            style={{
              margin: '0 0 6px',
              fontSize: 17,
              lineHeight: 1.12,
              fontWeight: 700,
              textTransform: 'uppercase',
            }}
          >
            {event.title}
          </h3>
        )}

        <div
          className="font-mono-zine"
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            color: 'var(--ink)',
            marginBottom: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Calendar size={12} />
          <span>{event.dateTime}</span>
        </div>

        <div
          style={{
            fontSize: 12,
            color: 'var(--ink-muted)',
            fontWeight: 600,
            marginBottom: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <MapPin size={12} />
          <span>@ {event.location}</span>
        </div>

        {/* Hashtags */}
        {event.tags && event.tags.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 5,
              marginBottom: 10,
            }}
          >
            {event.tags.slice(0, 3).map((tag, i) => (
              <span
                key={i}
                className="font-mono-zine"
                style={{
                  fontSize: 10.5,
                  background: '#ede4d0',
                  border: '1px solid rgba(26,24,22,0.28)',
                  padding: '1px 6px',
                  borderRadius: 3,
                  fontWeight: 700,
                }}
              >
                {tag.startsWith('#') ? tag : `#${tag}`}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Action */}
      <div
        style={{
          borderTop: '1px solid rgba(26,24,22,0.16)',
          paddingTop: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 6,
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 11.5,
            fontWeight: 700,
            color: 'var(--ink)',
          }}
        >
          {event.category === 'broadcast' ? (
            <>
              <Play size={12} /> Watch / Listen
            </>
          ) : event.registrationLink ? (
            <>
              <MapPin size={12} /> {event.category === 'covered' ? 'View Coverage' : 'Register & Details'}
            </>
          ) : (
            <>
              <MapPin size={12} /> Map &amp; Details
            </>
          )}
        </span>
        <Music2 size={13} style={{ opacity: 0.45 }} />
      </div>
    </article>
  );
}
