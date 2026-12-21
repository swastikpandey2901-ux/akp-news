import React from 'react';
import {
  Newspaper,
  CalendarDays,
  Megaphone,
  Mic,
  Zap,
  Search,
  X,
  Users,
} from 'lucide-react';

export default function Masthead({
  activeTab,
  onSelectTab,
  onOpenSubmit,
  searchQuery,
  onSearchChange,
  pendingCount,
  tickerItems,
  isAdmin,
}) {
  const tabs = [
    { id: 'scoop', label: 'THE RECENT SCOOP', icon: Newspaper },
    { id: 'happenings', label: 'CAMPUS HAPPENINGS', icon: CalendarDays },
    ...(isAdmin
      ? [
          {
            id: 'admin',
            label: 'ADMIN BULLETIN',
            icon: Megaphone,
            badge: pendingCount,
          },
        ]
      : []),
    { id: 'broadcast', label: 'LIVE BROADCAST', icon: Mic },
    { id: 'team', label: 'OUR CREW', icon: Users },
  ];

  const tickerText = tickerItems.join('  •  ');

  return (
    <header style={{ borderBottom: '2px solid var(--border-ink)' }}>
      {/* Top Masthead Band */}
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '18px 20px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        {/* Left Stamps */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: '50%',
              border: '2px solid var(--border-ink)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: 'rotate(-8deg)',
              background: 'rgba(251, 248, 241, 0.7)',
              flexShrink: 0,
            }}
            className="font-mono-zine"
          >
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1 }}>
              EST.
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1 }}>
              2026
            </span>
          </div>

          <div
            style={{
              border: '1.5px solid var(--border-ink)',
              borderRadius: 6,
              padding: '6px 10px',
              background: 'var(--paper-card)',
              lineHeight: 1.15,
              transform: 'rotate(-2deg)',
              boxShadow: '2px 2px 0 rgba(26,24,22,0.12)',
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 11, letterSpacing: 0.4 }}>
              100% FREE
            </div>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--ink-muted)' }}>
              FOR STUDENTS
            </div>
          </div>
        </div>

        {/* Center Newspaper Title */}
        <div style={{ textAlign: 'center', flex: '1 1 360px' }}>
          <h1
            className="font-masthead"
            onClick={() => onSelectTab('scoop')}
            style={{
              margin: 0,
              fontSize: 'clamp(2.1rem, 4.4vw, 3.5rem)',
              lineHeight: 1.02,
              fontWeight: 900,
              letterSpacing: '0.03em',
              cursor: 'pointer',
              color: 'var(--ink)',
            }}
          >
            THE AKP SAMACHAR
          </h1>
          <p
            className="font-mono-zine"
            style={{
              margin: '6px 0 0',
              fontSize: 11,
              letterSpacing: '0.08em',
              fontWeight: 700,
              color: 'var(--ink-muted)',
              textTransform: 'uppercase',
            }}
          >
            CAMPUS NEWS WITH A TWIST • THE VOICE OF STUDENTS • NO SIGN-UP, JUST SHOW UP!
          </p>
        </div>

        {/* Right Live Vibe Sticky Note */}
        <div
          style={{
            position: 'relative',
            background: '#efe3c8',
            border: '1.5px solid var(--border-ink)',
            padding: '8px 14px',
            transform: 'rotate(2.5deg)',
            boxShadow: '3px 3px 0 rgba(26,24,22,0.15)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -8,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 46,
              height: 14,
              background: 'var(--tape-kraft)',
              opacity: 0.85,
            }}
          />
          <div
            className="font-mono-zine"
            style={{ fontSize: 10, fontWeight: 700, color: 'var(--ink-muted)' }}
          >
            LIVE CAMPUS VIBE:
          </div>
          <div
            className="font-display"
            style={{ fontSize: 14, fontWeight: 700, letterSpacing: 0.5 }}
          >
            ⚡ CHAOTIC GOOD
          </div>
        </div>
      </div>

      {/* Double-rule Live Ticker */}
      <div
        style={{
          borderTop: '1.5px solid var(--border-ink)',
          borderBottom: '1.5px solid var(--border-ink)',
          background: 'rgba(251, 248, 241, 0.72)',
          overflow: 'hidden',
          padding: '6px 0',
        }}
      >
        <div className="ticker-track font-mono-zine" style={{ fontSize: 12.5, fontWeight: 700 }}>
          <span style={{ paddingRight: 48 }}>
            🔥 LIVE: {tickerText} 🔥
          </span>
          <span style={{ paddingRight: 48 }}>
            🔥 LIVE: {tickerText} 🔥
          </span>
        </div>
      </div>

      {/* Navigation Tabs + Search */}
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '10px 20px 0',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <nav
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 6,
            flexWrap: 'wrap',
          }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`zine-tab ${isActive ? 'zine-tab-active' : ''}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 13px',
                  fontSize: 12.5,
                  fontWeight: isActive ? 800 : 700,
                  cursor: 'pointer',
                  fontFamily: "'Oswald', sans-serif",
                  letterSpacing: '0.03em',
                }}
              >
                <Icon size={14} strokeWidth={2.3} />
                <span>{tab.label}</span>
                {tab.badge > 0 && (
                  <span
                    style={{
                      background: 'var(--accent-red)',
                      color: '#fff',
                      fontSize: 10,
                      fontWeight: 800,
                      padding: '1px 6px',
                      borderRadius: 999,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* Submit Gossip/Event CTA button */}
          <button
            onClick={onOpenSubmit}
            className="btn-highlight"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '7px 13px',
              marginBottom: 4,
              marginLeft: 4,
              borderRadius: 5,
              fontSize: 12.5,
            }}
          >
            <span>Submit Gossip / Event</span>
            <Zap size={14} fill="currentColor" />
          </button>
        </nav>

        {/* Search Box */}
        <div
          style={{
            position: 'relative',
            marginBottom: 6,
            flex: '0 1 270px',
            minWidth: 210,
          }}
        >
          <Search
            size={14}
            style={{
              position: 'absolute',
              left: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search events, rumors, free food..."
            style={{
              width: '100%',
              padding: '7px 28px 7px 30px',
              fontSize: 12.5,
              background: 'var(--paper-card)',
              border: '1.5px solid var(--border-ink)',
              borderRadius: 4,
              outline: 'none',
              color: 'var(--ink)',
            }}
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              style={{
                position: 'absolute',
                right: 6,
                top: '50%',
                transform: 'translateY(-50%)',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                color: 'var(--ink-muted)',
                padding: 2,
              }}
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
