import React, { useState } from 'react';
import { Send, Sparkles, ArrowRight } from 'lucide-react';

export default function AdminCorner({ onQuickPitch, onOpenFullSubmit }) {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [sentFlash, setSentFlash] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onQuickPitch({
      type: 'event',
      title: title.trim(),
      location: location.trim() || 'Campus (TBA)',
      dateTime: dateTime.trim() || 'UPCOMING • TBA',
      description: `Quick event pitch sent from the front page (${location.trim() || 'Campus'} • ${dateTime.trim() || 'TBA'}).`,
      tags: ['#CampusPitch'],
      image: '',
      submittedBy: 'Campus Contributor',
    });
    setTitle('');
    setLocation('');
    setDateTime('');
    setSentFlash(true);
    setTimeout(() => setSentFlash(false), 2600);
  }

  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Public Event / Gossip Tip Drop Card (Goes to hidden Admin Panel) */}
      <div
        style={{
          background: 'var(--paper-card)',
          border: '2px solid var(--border-ink)',
          padding: 16,
          boxShadow: '4px 5px 0 rgba(26,24,22,0.16)',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1.5px solid var(--border-ink)',
            paddingBottom: 8,
            marginBottom: 10,
          }}
        >
          <span
            className="font-display"
            style={{ fontSize: 16, fontWeight: 700, letterSpacing: '0.02em' }}
          >
            SHARE AN EVENT / SCOOP
          </span>
          <Sparkles size={16} color="#c93b2b" />
        </div>

        <p
          style={{
            margin: '0 0 12px',
            fontSize: 12.5,
            lineHeight: 1.4,
            color: 'var(--ink-muted)',
          }}
        >
          Hosting a jam, fest, or heard campus gossip? Send it to our editors —
          no login needed!
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="[ Event or Rumor Title ]"
            required
            className="font-mono-zine"
            style={{
              padding: '8px 10px',
              fontSize: 12.5,
              border: '1.5px solid var(--border-ink)',
              background: '#fffdf8',
              outline: 'none',
            }}
          />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="[ Location ]"
            className="font-mono-zine"
            style={{
              padding: '8px 10px',
              fontSize: 12.5,
              border: '1.5px solid var(--border-ink)',
              background: '#fffdf8',
              outline: 'none',
            }}
          />
          <input
            type="text"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            placeholder="[ Date/Time ]"
            className="font-mono-zine"
            style={{
              padding: '8px 10px',
              fontSize: 12.5,
              border: '1.5px solid var(--border-ink)',
              background: '#fffdf8',
              outline: 'none',
            }}
          />

          <button
            type="submit"
            className="btn-highlight"
            style={{
              marginTop: 4,
              padding: '9px 12px',
              fontSize: 13,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <Send size={14} />
            {sentFlash ? 'Sent to Editors for Review!' : '[ Send to AKP Newsroom ]'}
          </button>
        </form>

        <button
          onClick={onOpenFullSubmit}
          style={{
            marginTop: 12,
            width: '100%',
            background: 'transparent',
            border: '1px dashed var(--border-ink)',
            padding: '7px 10px',
            fontSize: 11.5,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: 'var(--ink)',
          }}
        >
          <span>Add Photo &amp; Full Gossip Details</span>
          <ArrowRight size={13} />
        </button>
      </div>

      {/* 0% Logins Postcard */}
      <div
        style={{
          border: '2px solid var(--border-ink)',
          background: '#f7f1e3',
          padding: '14px 16px',
          position: 'relative',
          boxShadow: '3px 4px 0 rgba(26,24,22,0.12)',
        }}
      >
        <div
          className="font-display"
          style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.03em' }}
        >
          0% LOGINS • 100% SHOW-UPS.
        </div>
        <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--ink-muted)' }}>
          Bookmark us to stay in the loop!
        </p>

        {/* Postmark Stamp */}
        <div
          className="font-mono-zine"
          style={{
            position: 'absolute',
            right: 10,
            top: '50%',
            transform: 'translateY(-50%) rotate(12deg)',
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: '1.5px dashed rgba(26,24,22,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 8.5,
            fontWeight: 700,
            textAlign: 'center',
            color: 'rgba(26,24,22,0.6)',
            pointerEvents: 'none',
          }}
        >
          AKP
          <br />
          FREE
        </div>
      </div>
    </aside>
  );
}
