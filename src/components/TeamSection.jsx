import React from 'react';
import { Camera, Mic, Newspaper } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/teamData';

function RoleIcon({ role }) {
  const lower = role.toLowerCase();
  if (lower.includes('camera')) return <Camera size={28} strokeWidth={1.7} />;
  if (lower.includes('reporter')) return <Mic size={28} strokeWidth={1.7} />;
  return <Newspaper size={28} strokeWidth={1.7} />;
}

export default function TeamSection() {
  return (
    <section style={{ marginTop: 36, paddingTop: 12 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 18,
          flexWrap: 'wrap',
        }}
      >
        <h2
          className="font-display"
          style={{
            margin: 0,
            fontSize: 'clamp(1.15rem, 4.5vw, 1.38rem)',
            fontWeight: 700,
            textTransform: 'uppercase',
          }}
        >
          MEET THE AKP NEWSROOM CREW
        </h2>
        <div
          style={{
            height: 2,
            background: 'var(--border-ink)',
            flex: 1,
            opacity: 0.75,
          }}
        />
        <span
          className="font-mono-zine"
          style={{
            fontSize: 11,
            fontWeight: 700,
            background: 'var(--highlighter)',
            border: '1px solid var(--border-ink)',
            padding: '2px 8px',
            whiteSpace: 'nowrap',
          }}
        >
          EST. 2026 CREW
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 20,
        }}
      >
        {TEAM_MEMBERS.map((member) => (
          <article
            key={member.id}
            className="zine-card"
            style={{
              position: 'relative',
              padding: '14px 14px 16px',
              transform: `rotate(${member.rotation}deg)`,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div className={`tape-strip tape-${member.tapeColor}`} />

            {/* Polaroid Photo Frame */}
            <div
              style={{
                height: 200,
                border: '1.5px solid var(--border-ink)',
                background: '#e9dfc9',
                marginBottom: 12,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                    display: 'block',
                  }}
                />
              ) : (
                <div
                  style={{
                    textAlign: 'center',
                    padding: 16,
                    color: 'var(--ink-muted)',
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      border: '2px dashed var(--border-ink)',
                      background: 'var(--paper-card)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 10px',
                    }}
                  >
                    <RoleIcon role={member.role} />
                  </div>
                  <div
                    className="font-mono-zine"
                    style={{ fontSize: 11, fontWeight: 700 }}
                  >
                    PHOTO COMING SOON
                  </div>
                </div>
              )}

              <span
                className="font-mono-zine"
                style={{
                  position: 'absolute',
                  bottom: 8,
                  left: 8,
                  background: '#fbf8f1',
                  border: '1px solid var(--border-ink)',
                  padding: '2px 7px',
                  fontSize: 10,
                  fontWeight: 700,
                  boxShadow: '2px 2px 0 rgba(0,0,0,0.18)',
                }}
              >
                {member.badge}
              </span>
            </div>

            <div
              className="font-mono-zine"
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: 'var(--accent-red)',
                marginBottom: 3,
              }}
            >
              {member.role}
            </div>

            <h3
              className="font-display"
              style={{
                margin: '0 0 6px',
                fontSize: 20,
                lineHeight: 1.1,
                textTransform: 'uppercase',
              }}
            >
              {member.name}
            </h3>

            <p
              style={{
                margin: 0,
                fontSize: 13,
                lineHeight: 1.45,
                color: 'var(--ink-muted)',
              }}
            >
              {member.bio}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
