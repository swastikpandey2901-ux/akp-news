import React, { useState, useRef, useEffect } from 'react';
import { ExternalLink, PlayCircle, Volume2, VolumeX } from 'lucide-react';

function InstaIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function getEmbedInfo(url) {
  if (!url) return { mode: 'demo', src: '' };
  const trimmed = url.trim();

  if (
    trimmed.startsWith('data:video/') ||
    trimmed.startsWith('blob:') ||
    /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed)
  ) {
    return { mode: 'video', src: trimmed };
  }

  const igMatch = trimmed.match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (igMatch && igMatch[1]) {
    if (igMatch[1] === 'C0xample123') {
      return { mode: 'demo', src: trimmed };
    }
    return {
      mode: 'iframe',
      src: `https://www.instagram.com/reel/${igMatch[1]}/embed/`,
    };
  }

  return { mode: 'demo', src: trimmed };
}

export default function InstaPhoneWidget({ instaSettings }) {
  const {
    handle = '@akp_samachar',
    profileUrl = 'https://www.instagram.com/akp_samachar?hvrq=MWRwaDYzc3F6cmhjNg==',
    reelUrl = '',
    caption = 'Watch our latest campus reel live!',
  } = instaSettings || {};

  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const embed = getEmbedInfo(reelUrl);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
    vid.play().catch(() => {});
  }, [isMuted, embed.src]);

  function toggleMute(e) {
    e.preventDefault();
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      videoRef.current.play().catch(() => {});
    }
  }

  const targetUrl =
    profileUrl || 'https://www.instagram.com/akp_samachar?hvrq=MWRwaDYzc3F6cmhjNg==';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Mobile Phone Frame */}
      <div
        style={{
          width: '100%',
          maxWidth: 278,
          background: '#1a1816',
          borderRadius: 28,
          padding: '12px 10px 14px',
          border: '2.5px solid #1a1816',
          boxShadow: '6px 8px 0 rgba(26, 24, 22, 0.22)',
          position: 'relative',
        }}
      >
        {/* Phone Top Speaker Notch */}
        <div
          style={{
            width: 64,
            height: 6,
            borderRadius: 999,
            background: '#3d3833',
            margin: '0 auto 10px',
          }}
        />

        {/* Phone Screen */}
        <div
          style={{
            background: '#fbf8f1',
            borderRadius: 18,
            overflow: 'hidden',
            border: '1px solid #3d3833',
          }}
        >
          {/* Clickable Instagram Header Bar */}
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              padding: '8px 10px',
              background:
                'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
              color: '#fff',
              textDecoration: 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
              <InstaIcon size={16} />
              <span
                style={{
                  fontWeight: 800,
                  fontSize: 12,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {handle}
              </span>
            </div>
            <span
              style={{
                fontSize: 10,
                fontWeight: 800,
                background: 'rgba(255,255,255,0.22)',
                padding: '2px 6px',
                borderRadius: 999,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 3,
                flexShrink: 0,
              }}
            >
              Open <ExternalLink size={10} />
            </span>
          </a>

          {/* Reel Viewport */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 330,
              background: '#121110',
              overflow: 'hidden',
            }}
          >
            {embed.mode === 'iframe' && (
              <>
                <iframe
                  src={embed.src}
                  title="AKP Samachar Instagram Reel"
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    display: 'block',
                  }}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
                {/* Click overlay so tapping anywhere opens Instagram directly */}
                <a
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${handle} on Instagram`}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 5,
                    background: 'transparent',
                  }}
                />
              </>
            )}

            {embed.mode === 'video' && (
              <a
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open ${handle} on Instagram`}
                style={{ display: 'block', width: '100%', height: '100%' }}
              >
                <video
                  ref={videoRef}
                  src={embed.src}
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  onPause={(e) => e.currentTarget.play().catch(() => {})}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </a>
            )}

            {embed.mode === 'demo' && (
              <a
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                  padding: 18,
                  textAlign: 'center',
                  color: '#fbf8f1',
                  textDecoration: 'none',
                  background:
                    'linear-gradient(180deg, rgba(26,24,22,0.52) 0%, rgba(26,24,22,0.9) 100%), url(/images/night-market.jpg) center/cover',
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    background: 'rgba(255, 230, 0, 0.92)',
                    color: '#1a1816',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 10,
                    border: '2px solid #1a1816',
                  }}
                >
                  <PlayCircle size={28} />
                </div>
                <div
                  className="font-display"
                  style={{ fontSize: 17, letterSpacing: '0.03em', marginBottom: 4 }}
                >
                  AKP REELS ON INSTAGRAM
                </div>
                <p
                  style={{
                    margin: '0 0 10px',
                    fontSize: 11.5,
                    color: '#e6dcc8',
                    lineHeight: 1.4,
                  }}
                >
                  {caption}
                </p>
                <span
                  className="font-mono-zine"
                  style={{
                    fontSize: 10.5,
                    background: '#ffe600',
                    color: '#1a1816',
                    padding: '4px 10px',
                    fontWeight: 700,
                    borderRadius: 4,
                  }}
                >
                  Tap to Open {handle} ↗
                </span>
              </a>
            )}

            {/* Sliding Mute / Unmute Toggle Switch */}
            {embed.mode === 'video' && (
              <button
                type="button"
                role="switch"
                aria-checked={!isMuted}
                onClick={toggleMute}
                aria-label={isMuted ? 'Slide to unmute reel' : 'Slide to mute reel'}
                style={{
                  position: 'absolute',
                  bottom: 10,
                  right: 10,
                  zIndex: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '4px 8px 4px 6px',
                  borderRadius: 999,
                  border: '1.5px solid rgba(255, 255, 255, 0.7)',
                  background: 'rgba(26, 24, 22, 0.82)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: 10.5,
                  fontWeight: 800,
                  backdropFilter: 'blur(4px)',
                }}
              >
                <span
                  style={{
                    position: 'relative',
                    width: 30,
                    height: 16,
                    borderRadius: 999,
                    background: isMuted ? '#6b6257' : '#ffe600',
                    transition: 'background-color 0.2s ease',
                    display: 'inline-block',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: 2,
                      left: isMuted ? 2 : 16,
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      background: isMuted ? '#fff' : '#1a1816',
                      transition: 'left 0.2s ease',
                    }}
                  />
                </span>
                {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                <span>{isMuted ? 'Muted' : 'Sound'}</span>
              </button>
            )}
          </div>

          {/* Phone Bottom Insta CTA */}
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              padding: '8px 10px',
              background: 'var(--paper-card)',
              borderTop: '1px solid var(--border-ink)',
              color: 'var(--ink)',
              textDecoration: 'none',
              fontSize: 11.5,
              fontWeight: 800,
            }}
          >
            <InstaIcon size={13} />
            Follow {handle} on Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
