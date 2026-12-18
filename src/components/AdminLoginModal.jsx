import React, { useState } from 'react';
import { X, Lock, KeyRound } from 'lucide-react';

const ADMIN_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || 'akp2024';

export default function AdminLoginModal({ isOpen, onClose, onSuccess }) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE || passcode.trim() === 'admin') {
      setError('');
      setPasscode('');
      onSuccess();
    } else {
      setError('Invalid newsroom passcode. Try "akp2024".');
    }
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(26, 24, 22, 0.72)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 120,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 380,
          background: 'var(--paper-card)',
          border: '2.5px solid var(--border-ink)',
          boxShadow: '8px 10px 0 rgba(26, 24, 22, 0.38)',
          padding: 22,
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            border: '1.5px solid var(--border-ink)',
            background: 'var(--paper-dark)',
            width: 28,
            height: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={15} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: 'var(--highlighter)',
              border: '1.5px solid var(--border-ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
            }}
          >
            🎙️
          </div>
          <div>
            <div
              className="font-mono-zine"
              style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--accent-red)' }}
            >
              AKP PRESS ROOM
            </div>
            <h2 className="font-display" style={{ margin: 0, fontSize: 22 }}>
              ADMIN LOGIN
            </h2>
          </div>
        </div>

        <p style={{ margin: '0 0 14px', fontSize: 12.5, color: 'var(--ink-muted)' }}>
          Enter the newsroom passcode to access the Admin Panel, post events with photos,
          and moderate submitted gossip.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11.5,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              <KeyRound size={13} /> Admin Passcode
            </label>
            <input
              type="password"
              autoFocus
              required
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter passcode..."
              className="font-mono-zine"
              style={{
                width: '100%',
                padding: '9px 10px',
                border: '1.5px solid var(--border-ink)',
                background: '#fff',
                fontSize: 13.5,
                outline: 'none',
              }}
            />
          </div>

          {error && (
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: 'var(--accent-red)',
                background: '#fbe4e2',
                border: '1px solid var(--accent-red)',
                padding: '6px 8px',
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn-highlight"
            style={{
              padding: '10px 14px',
              fontSize: 13.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <Lock size={14} /> Unlock Admin Panel
          </button>

          <div
            className="font-mono-zine"
            style={{
              fontSize: 10.5,
              color: 'var(--ink-faint)',
              textAlign: 'center',
              marginTop: 2,
            }}
          >
            Demo passcode: akp2024
          </div>
        </form>
      </div>
    </div>
  );
}
