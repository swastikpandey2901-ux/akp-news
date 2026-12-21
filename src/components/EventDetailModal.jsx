import React, { useState } from 'react';
import { X, MapPin, Calendar, Share2, Check, UserCheck, ExternalLink, Phone } from 'lucide-react';

export default function EventDetailModal({ event, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!event) return null;

  function handleShare() {
    const shareText = `📰 THE AKP SAMACHAR: ${event.title}\n📅 ${event.dateTime}\n📍 ${event.location}\n\n${event.description}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(26, 24, 22, 0.65)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 100,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 580,
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'var(--paper-card)',
          border: '2.5px solid var(--border-ink)',
          boxShadow: '8px 10px 0 rgba(26, 24, 22, 0.35)',
          padding: 22,
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            border: '1.5px solid var(--border-ink)',
            background: 'var(--paper-dark)',
            width: 30,
            height: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 5,
          }}
        >
          <X size={16} />
        </button>

        {event.image && (
          <div
            style={{
              height: 230,
              border: '1.5px solid var(--border-ink)',
              overflow: 'hidden',
              marginBottom: 14,
              background: '#ded5c3',
            }}
          >
            <img
              src={event.image}
              alt={event.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        )}

        <div
          className="font-mono-zine"
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--accent-red)',
            textTransform: 'uppercase',
            marginBottom: 4,
          }}
        >
          {event.isFeatured ? '🔥 THIS WEEK’S MAIN EVENT' : event.category?.toUpperCase() || 'EVENT'}
        </div>

        <h2
          className="font-display"
          style={{
            margin: '0 0 10px',
            fontSize: 28,
            lineHeight: 1.05,
            textTransform: 'uppercase',
          }}
        >
          {event.title}
        </h2>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 14,
            padding: '8px 12px',
            background: '#efe6d4',
            border: '1px solid var(--border-ink)',
          }}
          className="font-mono-zine"
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700 }}>
            <Calendar size={14} /> {event.dateTime}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700 }}>
            <MapPin size={14} /> {event.location}
          </span>
          {event.postedBy && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12 }}>
              <UserCheck size={14} /> {event.postedBy}
            </span>
          )}
        </div>

        <p style={{ margin: '0 0 14px', fontSize: 14.5, lineHeight: 1.6, color: 'var(--ink)' }}>
          {event.description}
        </p>

        {event.tags && event.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
            {event.tags.map((tag, i) => (
              <span
                key={i}
                className="font-mono-zine"
                style={{
                  fontSize: 11.5,
                  background: '#ede4d0',
                  border: '1px solid var(--border-ink)',
                  padding: '2px 8px',
                  fontWeight: 700,
                }}
              >
                {tag.startsWith('#') ? tag : `#${tag}`}
              </span>
            ))}
          </div>
        )}

        {(event.registrationLink || event.contactNumber) && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 16,
              padding: '10px 12px',
              background: '#f7f1e3',
              border: '1.5px dashed var(--border-ink)',
            }}
          >
            {event.registrationLink && (
              <a
                href={event.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-highlight"
                style={{
                  padding: '7px 13px',
                  fontSize: 12.5,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <ExternalLink size={14} />
                {event.category === 'covered' ? 'View Coverage / Reel' : 'Register for Event'}
              </a>
            )}
            {event.contactNumber && (
              <a
                href={`tel:${event.contactNumber.replace(/\s+/g, '')}`}
                style={{
                  padding: '7px 12px',
                  fontSize: 12.5,
                  fontWeight: 700,
                  background: '#fff',
                  color: 'var(--ink)',
                  border: '1.5px solid var(--border-ink)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Phone size={14} />
                Contact: {event.contactNumber}
              </a>
            )}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1.5px solid var(--border-ink)',
            paddingTop: 12,
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <span className="font-mono-zine" style={{ fontSize: 11.5, fontWeight: 700 }}>
            0% LOGINS • JUST SHOW UP!
          </span>

          <button
            onClick={handleShare}
            className="btn-highlight"
            style={{
              padding: '8px 14px',
              fontSize: 12.5,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            {copied ? <Check size={14} /> : <Share2 size={14} />}
            {copied ? 'Copied Event Details!' : 'Share Event'}
          </button>
        </div>
      </div>
    </div>
  );
}
