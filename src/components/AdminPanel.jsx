import React, { useState } from 'react';
import {
  PlusCircle,
  Upload,
  Trash2,
  Check,
  Edit3,
  Star,
  Inbox,
  Newspaper,
  RotateCcw,
  XCircle,
  LogOut,
  Smartphone,
  Link2,
  Phone,
} from 'lucide-react';
import { uploadPhoto } from '../services/newsroomApi';

const SAMPLE_PHOTOS = [
  { label: 'Night Market', url: '/images/night-market.jpg' },
  { label: 'Open Mic', url: '/images/open-mic.jpg' },
  { label: 'Dorm Cook-Off', url: '/images/dorm-cookoff.jpg' },
  { label: 'Weekly Show', url: '/images/weekly-show.svg' },
];

const EMPTY_FORM = {
  title: '',
  category: 'event',
  dateTime: '',
  location: '',
  highlights: '',
  description: '',
  tags: '',
  image: '',
  tapeColor: 'yellow',
  isFeatured: false,
  isFlyer: false,
  registrationLink: '',
  contactNumber: '',
  postedBy: 'AKP Editorial',
};

export default function AdminPanel({
  events,
  pendingSubmissions,
  instaSettings,
  onSaveInstaSettings,
  tickerLines,
  onSaveTickerLines,
  onPublishEvent,
  onUpdateEvent,
  onDeleteEvent,
  onSetFeatured,
  onApproveSubmissionDirectly,
  onRemoveSubmission,
  onResetDemo,
  onLogoutAdmin,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [instaForm, setInstaForm] = useState(
    instaSettings || {
      handle: '@akp_samachar',
      profileUrl: 'https://www.instagram.com/akp_samachar?hvrq=MWRwaDYzc3F6cmhjNg==',
      reelUrl: '',
      caption: 'Watch our latest campus reel live!',
    }
  );
  const [tickerText, setTickerText] = useState((tickerLines || []).join('\n'));
  const [editingEventId, setEditingEventId] = useState(null);
  const [reviewingSubmissionId, setReviewingSubmissionId] = useState(null);
  const [statusBanner, setStatusBanner] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  function flashStatus(msg) {
    setStatusBanner(msg);
    setTimeout(() => setStatusBanner(''), 3000);
  }

  async function handlePhotoUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const url = await uploadPhoto(file);
    if (url) {
      setForm((prev) => ({ ...prev, image: url, isFlyer: false }));
    }
    setIsUploading(false);
  }

  function handleSubmitForm(e) {
    e.preventDefault();
    if (!form.title.trim()) return;

    const parsedTags = form.tags
      .split(/[\s,]+/)
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => (t.startsWith('#') ? t : `#${t}`));

    const payload = {
      title: form.title.trim(),
      category: form.category,
      dateTime: form.dateTime.trim() || 'UPCOMING • TBA',
      location: form.location.trim() || 'Campus Quad',
      highlights: form.highlights.trim(),
      description:
        form.description.trim() ||
        'No registration needed. Just show up with your friends!',
      tags: parsedTags.length > 0 ? parsedTags : ['#AKPSamachar'],
      image: form.image,
      tapeColor: form.tapeColor,
      isFeatured: form.isFeatured,
      isFlyer: !form.image && form.isFlyer,
      registrationLink: form.registrationLink.trim(),
      contactNumber: form.contactNumber.trim(),
      postedBy: form.postedBy.trim() || 'AKP Editorial',
    };

    if (editingEventId) {
      onUpdateEvent(editingEventId, payload);
      flashStatus(`Updated "${payload.title}" on the live site!`);
      setEditingEventId(null);
    } else {
      onPublishEvent(payload);
      if (reviewingSubmissionId) {
        onRemoveSubmission(reviewingSubmissionId);
        setReviewingSubmissionId(null);
        flashStatus(`Approved & published "${payload.title}" live!`);
      } else {
        flashStatus(`Published "${payload.title}" live to AKP Samachar!`);
      }
    }

    setForm(EMPTY_FORM);
  }

  function startReviewSubmission(sub) {
    setEditingEventId(null);
    setReviewingSubmissionId(sub.id);
    setForm({
      title: sub.title,
      category: sub.type === 'gossip' ? 'gossip' : 'event',
      dateTime: sub.dateTime || '',
      location: sub.location || '',
      highlights: sub.type === 'gossip' ? 'STUDENT TIP • VERIFIED' : '',
      description: sub.description || '',
      tags: (sub.tags || []).join(', '),
      image: sub.image || '',
      tapeColor: sub.type === 'gossip' ? 'pink' : 'yellow',
      isFeatured: false,
      isFlyer: !sub.image,
      registrationLink: '',
      contactNumber: '',
      postedBy: sub.submittedBy ? `Via ${sub.submittedBy}` : 'Campus Tip Line',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startEditLiveEvent(evt) {
    setReviewingSubmissionId(null);
    setEditingEventId(evt.id);
    setForm({
      title: evt.title,
      category: evt.category || 'event',
      dateTime: evt.dateTime || '',
      location: evt.location || '',
      highlights: evt.highlights || '',
      description: evt.description || '',
      tags: (evt.tags || []).join(', '),
      image: evt.image || '',
      tapeColor: evt.tapeColor || 'yellow',
      isFeatured: Boolean(evt.isFeatured),
      isFlyer: Boolean(evt.isFlyer),
      registrationLink: evt.registrationLink || '',
      contactNumber: evt.contactNumber || '',
      postedBy: evt.postedBy || 'AKP Editorial',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEditing() {
    setEditingEventId(null);
    setReviewingSubmissionId(null);
    setForm(EMPTY_FORM);
  }

  return (
    <section style={{ padding: '22px 0 40px' }}>
      {/* Admin Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          borderBottom: '2px solid var(--border-ink)',
          paddingBottom: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <div
            className="font-mono-zine"
            style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-red)' }}
          >
            NEWSROOM CONTROL DESK • NO LOGIN BARRIERS
          </div>
          <h2 className="font-display" style={{ margin: '2px 0 0', fontSize: 28 }}>
            ADMIN BULLETIN &amp; GOSSIP MODERATION
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={onResetDemo}
            style={{
              background: 'var(--paper-card)',
              border: '1.5px solid var(--border-ink)',
              padding: '7px 12px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <RotateCcw size={13} /> Reset Demo Data
          </button>

          <button
            type="button"
            onClick={onLogoutAdmin}
            style={{
              background: '#fbe4e2',
              border: '1.5px solid var(--border-ink)',
              padding: '7px 12px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <LogOut size={13} /> Lock Admin
          </button>
        </div>
      </div>

      {statusBanner && (
        <div
          style={{
            background: 'var(--highlighter)',
            border: '2px solid var(--border-ink)',
            padding: '10px 14px',
            marginBottom: 18,
            fontWeight: 800,
            fontSize: 13.5,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Check size={16} />
          {statusBanner}
        </div>
      )}

      {/* Two Column Admin Workspace */}
      <div className="admin-grid">
        {/* LEFT: Post / Edit Event Form */}
        <div
          style={{
            background: 'var(--paper-card)',
            border: '2px solid var(--border-ink)',
            padding: 18,
            boxShadow: '5px 6px 0 rgba(26,24,22,0.16)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
              borderBottom: '1.5px solid var(--border-ink)',
              paddingBottom: 8,
            }}
          >
            <h3
              className="font-display"
              style={{
                margin: 0,
                fontSize: 19,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <PlusCircle size={18} />
              {editingEventId
                ? 'EDIT LIVE POST'
                : reviewingSubmissionId
                  ? 'REVIEW & PUBLISH SUBMISSION'
                  : 'POST NEW UPCOMING EVENT'}
            </h3>
            {(editingEventId || reviewingSubmissionId) && (
              <button
                type="button"
                onClick={cancelEditing}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border-ink)',
                  padding: '3px 8px',
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmitForm} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 3 }}>
                Event / Story Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. AKP Midnight Acoustic Jam"
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  border: '1.5px solid var(--border-ink)',
                  background: '#fff',
                  fontSize: 13.5,
                }}
              />
            </div>

            <div className="form-grid-2">
              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 3 }}>
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    border: '1.5px solid var(--border-ink)',
                    background: '#fff',
                    fontSize: 13,
                  }}
                >
                  <option value="event">📅 Upcoming Campus Event</option>
                  <option value="covered">🎬 Previous Covered Event (Our Work)</option>
                  <option value="gossip">🤫 Gossip / Scoop</option>
                  <option value="broadcast">🎙️ Live Broadcast</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 3 }}>
                  Masking Tape Color
                </label>
                <select
                  value={form.tapeColor}
                  onChange={(e) => setForm({ ...form, tapeColor: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    border: '1.5px solid var(--border-ink)',
                    background: '#fff',
                    fontSize: 13,
                  }}
                >
                  <option value="yellow">Yellow Tape</option>
                  <option value="cyan">Cyan Tape</option>
                  <option value="pink">Pink Tape</option>
                  <option value="kraft">Kraft Paper Tape</option>
                </select>
              </div>
            </div>

            <div className="form-grid-2">
              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 3 }}>
                  Date &amp; Time
                </label>
                <input
                  type="text"
                  value={form.dateTime}
                  onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
                  placeholder="FRIDAY • 7:00 PM"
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
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 3 }}>
                  Location
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Student Quad"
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
              <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 3 }}>
                Full Event Details / Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Tell students what's happening, freebies, lineup, or campus tea..."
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

            <div className="form-grid-2">
              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 3 }}>
                  Highlights Strip (optional)
                </label>
                <input
                  type="text"
                  value={form.highlights}
                  onChange={(e) => setForm({ ...form, highlights: e.target.value })}
                  placeholder="LIVE BAND • FREE CHAI"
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
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 3 }}>
                  Hashtags
                </label>
                <input
                  type="text"
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                  placeholder="#FreeFood #LiveMusic"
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

            {/* Registration Link & Contact Number */}
            <div className="form-grid-2">
              <div>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 11.5,
                    fontWeight: 700,
                    marginBottom: 3,
                  }}
                >
                  <Link2 size={12} /> Registration / Gallery Link
                </label>
                <input
                  type="url"
                  value={form.registrationLink}
                  onChange={(e) => setForm({ ...form, registrationLink: e.target.value })}
                  placeholder="https://forms.gle/..."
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
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 11.5,
                    fontWeight: 700,
                    marginBottom: 3,
                  }}
                >
                  <Phone size={12} /> Contact Number (Details)
                </label>
                <input
                  type="tel"
                  value={form.contactNumber}
                  onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                  placeholder="+91 98765 43210"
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

            {/* Photo Upload + Quick Samples */}
            <div>
              <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                Event Photo
              </label>
              {form.image ? (
                <div
                  style={{
                    position: 'relative',
                    height: 130,
                    border: '1.5px solid var(--border-ink)',
                    overflow: 'hidden',
                    marginBottom: 6,
                  }}
                >
                  <img
                    src={form.image}
                    alt="Upload preview"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, image: '' })}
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
                    padding: 12,
                    border: '1.5px dashed var(--border-ink)',
                    background: 'var(--paper-bg)',
                    cursor: 'pointer',
                    fontSize: 12.5,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  <Upload size={15} />
                  <span>{isUploading ? 'Uploading photo...' : 'Upload Photo from Device'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 600 }}>
                  Or pick sample:
                </span>
                {SAMPLE_PHOTOS.map((sp) => (
                  <button
                    key={sp.url}
                    type="button"
                    onClick={() => setForm({ ...form, image: sp.url, isFlyer: false })}
                    style={{
                      fontSize: 10.5,
                      padding: '2px 7px',
                      border: '1px solid var(--border-ink)',
                      background: form.image === sp.url ? 'var(--highlighter)' : 'var(--paper-bg)',
                      cursor: 'pointer',
                      fontWeight: 700,
                    }}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 12.5,
                fontWeight: 700,
                padding: '6px 8px',
                background: '#f7f1e3',
                border: '1px solid var(--border-ink)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
              />
              <Star size={14} fill={form.isFeatured ? '#ffe600' : 'none'} />
              Feature as &quot;This Week&apos;s Main Event&quot; on Front Page
            </label>

            <button
              type="submit"
              className="btn-highlight"
              style={{
                padding: '11px 16px',
                fontSize: 14,
                marginTop: 4,
              }}
            >
              {editingEventId
                ? 'Save Changes to Live Event'
                : reviewingSubmissionId
                  ? 'Approve & Publish to Front Page'
                  : '+ Post Event Live Now'}
            </button>
          </form>
        </div>

        {/* RIGHT: Instagram Phone Controls + Pending Queue + Live Posts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Instagram & Reel Phone Settings */}
          <div
            style={{
              background: 'var(--paper-card)',
              border: '2px solid var(--border-ink)',
              padding: 18,
              boxShadow: '5px 6px 0 rgba(26,24,22,0.16)',
            }}
          >
            <div
              style={{
                borderBottom: '1.5px solid var(--border-ink)',
                paddingBottom: 8,
                marginBottom: 12,
              }}
            >
              <h3
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: 19,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                <Smartphone size={18} />
                INSTAGRAM &amp; REEL PHONE PLAYER
              </h3>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSaveInstaSettings(instaForm);
                flashStatus('Updated Instagram link & Reel playing in the phone!');
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 9 }}
            >
              <div className="form-grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 3 }}>
                    Instagram Handle
                  </label>
                  <input
                    type="text"
                    value={instaForm.handle}
                    onChange={(e) => setInstaForm({ ...instaForm, handle: e.target.value })}
                    placeholder="@akp.samachar"
                    style={{
                      width: '100%',
                      padding: '7px 9px',
                      border: '1.5px solid var(--border-ink)',
                      background: '#fff',
                      fontSize: 12.5,
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 3 }}>
                    Instagram Profile URL
                  </label>
                  <input
                    type="url"
                    value={instaForm.profileUrl}
                    onChange={(e) => setInstaForm({ ...instaForm, profileUrl: e.target.value })}
                    placeholder="https://instagram.com/akp.samachar"
                    style={{
                      width: '100%',
                      padding: '7px 9px',
                      border: '1.5px solid var(--border-ink)',
                      background: '#fff',
                      fontSize: 12.5,
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 3 }}>
                  Reel Video URL (.mp4 or Instagram Reel link)
                </label>
                <input
                  type="text"
                  value={instaForm.reelUrl}
                  onChange={(e) => setInstaForm({ ...instaForm, reelUrl: e.target.value })}
                  placeholder="https://www.instagram.com/reel/... or video .mp4 URL"
                  style={{
                    width: '100%',
                    padding: '7px 9px',
                    border: '1.5px solid var(--border-ink)',
                    background: '#fff',
                    fontSize: 12.5,
                    marginBottom: 6,
                  }}
                />
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '5px 9px',
                    border: '1px dashed var(--border-ink)',
                    background: 'var(--paper-bg)',
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <Upload size={13} />
                  <span>Or Upload Reel Video (.mp4)</span>
                  <input
                    type="file"
                    accept="video/*"
                    style={{ display: 'none' }}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const url = await uploadPhoto(file);
                      if (url) {
                        const updated = { ...instaForm, reelUrl: url };
                        setInstaForm(updated);
                        onSaveInstaSettings(updated);
                        flashStatus('Reel video uploaded & playing in phone!');
                      }
                    }}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="btn-highlight"
                style={{ padding: '8px 12px', fontSize: 12.5 }}
              >
                Update Phone Reel &amp; Insta Link
              </button>
            </form>
          </div>

          {/* Top Running News Ticker Editor */}
          <div
            style={{
              background: 'var(--paper-card)',
              border: '2px solid var(--border-ink)',
              padding: 18,
              boxShadow: '5px 6px 0 rgba(26,24,22,0.16)',
            }}
          >
            <div
              style={{
                borderBottom: '1.5px solid var(--border-ink)',
                paddingBottom: 8,
                marginBottom: 12,
              }}
            >
              <h3
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: 19,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                🔥 TOP RUNNING NEWS TICKER
              </h3>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const lines = tickerText
                  .split('\n')
                  .map((l) => l.trim())
                  .filter(Boolean);
                onSaveTickerLines(lines);
                flashStatus('Updated top running news ticker!');
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 9 }}
            >
              <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)' }}>
                Enter one headline per line (these scroll at the top below the masthead):
              </label>
              <textarea
                rows={4}
                value={tickerText}
                onChange={(e) => setTickerText(e.target.value)}
                placeholder={'Quad Festival Friday 7 PM\nOpen Mic tonight at 8 PM\nNo registration needed!'}
                className="font-mono-zine"
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  border: '1.5px solid var(--border-ink)',
                  background: '#fff',
                  fontSize: 12.5,
                  resize: 'vertical',
                }}
              />
              <button
                type="submit"
                className="btn-highlight"
                style={{ padding: '8px 12px', fontSize: 12.5 }}
              >
                Update Running Ticker
              </button>
            </form>
          </div>

          {/* Pending Queue */}
          <div
            style={{
              background: 'var(--paper-card)',
              border: '2px solid var(--border-ink)',
              padding: 18,
              boxShadow: '5px 6px 0 rgba(26,24,22,0.16)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1.5px solid var(--border-ink)',
                paddingBottom: 8,
                marginBottom: 12,
              }}
            >
              <h3
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: 19,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                <Inbox size={18} />
                INCOMING GOSSIP &amp; EVENT QUEUE ({pendingSubmissions.length})
              </h3>
            </div>

            {pendingSubmissions.length === 0 ? (
              <p
                className="font-mono-zine"
                style={{ fontSize: 12.5, color: 'var(--ink-muted)', margin: '8px 0' }}
              >
                Inbox zero! No pending gossip or event submissions right now.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {pendingSubmissions.map((sub) => (
                  <div
                    key={sub.id}
                    style={{
                      border: '1.5px solid var(--border-ink)',
                      background: '#f7f1e3',
                      padding: 12,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 4,
                        gap: 8,
                      }}
                    >
                      <span
                        className="font-mono-zine"
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          padding: '2px 6px',
                          background: sub.type === 'gossip' ? 'var(--tape-pink)' : 'var(--tape-cyan)',
                          border: '1px solid var(--border-ink)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {sub.type === 'gossip' ? '🤫 GOSSIP TIP' : '📅 EVENT PITCH'}
                      </span>
                      <span className="font-mono-zine" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                        by {sub.submittedBy || 'Anonymous'}
                      </span>
                    </div>

                    <div className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
                      {sub.title}
                    </div>

                    <p style={{ margin: '0 0 8px', fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.4 }}>
                      {sub.description}
                    </p>

                    {sub.image && (
                      <div
                        style={{
                          height: 90,
                          border: '1px solid var(--border-ink)',
                          overflow: 'hidden',
                          marginBottom: 8,
                        }}
                      >
                        <img
                          src={sub.image}
                          alt={sub.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                    )}

                    <div
                      className="font-mono-zine"
                      style={{ fontSize: 11, marginBottom: 10, color: 'var(--ink)' }}
                    >
                      📍 {sub.location || 'TBA'} • 🕒 {sub.dateTime || 'TBA'}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      <button
                        type="button"
                        onClick={() => startReviewSubmission(sub)}
                        className="btn-highlight"
                        style={{
                          padding: '5px 10px',
                          fontSize: 11.5,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <Edit3 size={12} /> Edit &amp; Decide How to Post
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onApproveSubmissionDirectly(sub);
                          flashStatus(`Approved & posted "${sub.title}"!`);
                        }}
                        style={{
                          padding: '5px 10px',
                          fontSize: 11.5,
                          fontWeight: 700,
                          background: '#dff5e5',
                          border: '1.5px solid var(--border-ink)',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <Check size={12} /> Post Directly
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveSubmission(sub.id)}
                        style={{
                          padding: '5px 9px',
                          fontSize: 11.5,
                          fontWeight: 700,
                          background: '#fbe4e2',
                          border: '1.5px solid var(--border-ink)',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <XCircle size={12} /> Dismiss
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Live Posts Manager */}
          <div
            style={{
              background: 'var(--paper-card)',
              border: '2px solid var(--border-ink)',
              padding: 18,
              boxShadow: '5px 6px 0 rgba(26,24,22,0.16)',
            }}
          >
            <div
              style={{
                borderBottom: '1.5px solid var(--border-ink)',
                paddingBottom: 8,
                marginBottom: 12,
              }}
            >
              <h3
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: 19,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                <Newspaper size={18} />
                MANAGE LIVE POSTS ({events.length})
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 340, overflowY: 'auto' }}>
              {events.map((evt) => (
                <div
                  key={evt.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '8px 10px',
                    border: '1px solid var(--border-ink)',
                    background: evt.isFeatured ? '#fff8cc' : '#faf6ec',
                  }}
                >
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: 13,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {evt.isFeatured ? '⭐ ' : ''}
                      {evt.title}
                    </div>
                    <div className="font-mono-zine" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                      {evt.dateTime} • {evt.location}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                    {!evt.isFeatured && (
                      <button
                        type="button"
                        title="Set as Main Event"
                        onClick={() => onSetFeatured(evt.id)}
                        style={{
                          padding: '4px 7px',
                          fontSize: 11,
                          fontWeight: 700,
                          border: '1px solid var(--border-ink)',
                          background: '#fff',
                          cursor: 'pointer',
                        }}
                      >
                        <Star size={12} />
                      </button>
                    )}
                    <button
                      type="button"
                      title="Edit Post"
                      onClick={() => startEditLiveEvent(evt)}
                      style={{
                        padding: '4px 7px',
                        fontSize: 11,
                        fontWeight: 700,
                        border: '1px solid var(--border-ink)',
                        background: '#fff',
                        cursor: 'pointer',
                      }}
                    >
                      <Edit3 size={12} />
                    </button>
                    <button
                      type="button"
                      title="Delete Post"
                      onClick={() => onDeleteEvent(evt.id)}
                      style={{
                        padding: '4px 7px',
                        fontSize: 11,
                        fontWeight: 700,
                        border: '1px solid var(--border-ink)',
                        background: '#fbe4e2',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
