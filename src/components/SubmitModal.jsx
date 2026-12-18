import React, { useState } from 'react';
import { X, Upload, Send, CheckCircle2, Flame, MessageSquareWarning, Trash2 } from 'lucide-react';
import { uploadPhoto } from '../services/newsroomApi';

export default function SubmitModal({ isOpen, onClose, onSubmitTip }) {
  const [type, setType] = useState('event');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [tags, setTags] = useState('');
  const [submittedBy, setSubmittedBy] = useState('');
  const [image, setImage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  if (!isOpen) return null;

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const url = await uploadPhoto(file);
    if (url) setImage(url);
    setIsUploading(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const parsedTags = tags
      .split(/[\s,]+/)
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => (t.startsWith('#') ? t : `#${t}`));

    onSubmitTip({
      type,
      title: title.trim(),
      description: description.trim(),
      location: location.trim() || 'Campus (TBA)',
      dateTime: dateTime.trim() || (type === 'gossip' ? 'BREAKING TIP' : 'UPCOMING'),
      tags: parsedTags.length > 0 ? parsedTags : [type === 'gossip' ? '#CampusScoop' : '#CampusEvent'],
      image,
      submittedBy: submittedBy.trim() || 'Anonymous Insider',
    });

    setSubmittedSuccess(true);
    setTimeout(() => {
      setTitle('');
      setDescription('');
      setLocation('');
      setDateTime('');
      setTags('');
      setSubmittedBy('');
      setImage('');
      setSubmittedSuccess(false);
      onClose();
    }, 1800);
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
          maxWidth: 540,
          maxHeight: '92vh',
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
          }}
        >
          <X size={16} />
        </button>

        {submittedSuccess ? (
          <div style={{ textAlign: 'center', padding: '32px 12px' }}>
            <CheckCircle2 size={46} color="#1f7a4c" style={{ marginBottom: 10 }} />
            <h3 className="font-display" style={{ margin: '0 0 8px', fontSize: 24 }}>
              SENT TO THE AKP NEWSROOM!
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-muted)' }}>
              Your {type === 'gossip' ? 'gossip tip' : 'event'} is now in the{' '}
              <strong>Admin Bulletin Queue</strong>. Our editors will review &amp; decide how
              to post it on the front page!
            </p>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: 14, paddingRight: 32 }}>
              <div
                className="font-mono-zine"
                style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-red)' }}
              >
                NO LOGIN NEEDED • GOES DIRECTLY TO ADMIN REVIEW
              </div>
              <h2 className="font-display" style={{ margin: '2px 0 4px', fontSize: 24 }}>
                SUBMIT GOSSIP OR AN EVENT ⚡
              </h2>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-muted)' }}>
                Spread the word about a hostel jam, pop-up stall, or spicy campus scoop.
                Admins review every submission before publishing.
              </p>
            </div>

            {/* Type Toggle */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              <button
                type="button"
                onClick={() => setType('event')}
                style={{
                  padding: '9px 12px',
                  border: '1.5px solid var(--border-ink)',
                  background: type === 'event' ? 'var(--highlighter)' : 'var(--paper-bg)',
                  fontWeight: 800,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <Flame size={15} /> Campus Event
              </button>
              <button
                type="button"
                onClick={() => setType('gossip')}
                style={{
                  padding: '9px 12px',
                  border: '1.5px solid var(--border-ink)',
                  background: type === 'gossip' ? 'var(--highlighter)' : 'var(--paper-bg)',
                  fontWeight: 800,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <MessageSquareWarning size={15} /> Spicy Gossip / Tip
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                  {type === 'gossip' ? 'Headline / Rumor *' : 'Event Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    type === 'gossip'
                      ? 'e.g. Surprise acoustic jam at Gate 2 tonight!'
                      : 'e.g. Hostel 4 Midnight Maggi Cook-Off'
                  }
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    border: '1.5px solid var(--border-ink)',
                    background: '#fff',
                    fontSize: 13.5,
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Student Quad"
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      border: '1.5px solid var(--border-ink)',
                      background: '#fff',
                      fontSize: 13,
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                    Date / Time
                  </label>
                  <input
                    type="text"
                    value={dateTime}
                    onChange={(e) => setDateTime(e.target.value)}
                    placeholder="e.g. FRIDAY • 8:00 PM"
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      border: '1.5px solid var(--border-ink)',
                      background: '#fff',
                      fontSize: 13,
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                  Full Details / Story *
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Spill the tea or share what people should know before showing up..."
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    border: '1.5px solid var(--border-ink)',
                    background: '#fff',
                    fontSize: 13,
                    resize: 'vertical',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                    Tags (comma or space separated)
                  </label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="#FreeFood, #Music"
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      border: '1.5px solid var(--border-ink)',
                      background: '#fff',
                      fontSize: 13,
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                    Your Alias (Optional)
                  </label>
                  <input
                    type="text"
                    value={submittedBy}
                    onChange={(e) => setSubmittedBy(e.target.value)}
                    placeholder="Anonymous Insider"
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      border: '1.5px solid var(--border-ink)',
                      background: '#fff',
                      fontSize: 13,
                    }}
                  />
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                  Attach Photo / Flyer (Optional)
                </label>
                {image ? (
                  <div
                    style={{
                      position: 'relative',
                      border: '1.5px solid var(--border-ink)',
                      height: 120,
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={image}
                      alt="Preview"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <button
                      type="button"
                      onClick={() => setImage('')}
                      style={{
                        position: 'absolute',
                        top: 6,
                        right: 6,
                        background: '#fff',
                        border: '1.5px solid var(--border-ink)',
                        padding: '4px 8px',
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <Trash2 size={12} /> Remove
                    </button>
                  </div>
                ) : (
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      padding: '12px',
                      border: '1.5px dashed var(--border-ink)',
                      background: 'var(--paper-bg)',
                      cursor: 'pointer',
                      fontSize: 12.5,
                      fontWeight: 600,
                    }}
                  >
                    <Upload size={15} />
                    <span>
                      {isUploading ? 'Uploading photo...' : 'Click to upload event photo or screenshot'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                )}
              </div>

              <button
                type="submit"
                className="btn-highlight"
                style={{
                  marginTop: 6,
                  padding: '11px 16px',
                  fontSize: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                <Send size={15} />
                Send to Admin Panel for Review
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
