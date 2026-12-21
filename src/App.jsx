import React, { useState, useEffect, useMemo } from 'react';
import Masthead from './components/Masthead';
import HeroSection from './components/HeroSection';
import EventCard from './components/EventCard';
import AdminCorner from './components/AdminCorner';
import AdminPanel from './components/AdminPanel';
import AdminLoginModal from './components/AdminLoginModal';
import SubmitModal from './components/SubmitModal';
import EventDetailModal from './components/EventDetailModal';
import TeamSection from './components/TeamSection';
import InstaPhoneWidget from './components/InstaPhoneWidget';
import { TICKER_DEFAULTS } from './data/initialData';
import {
  loadEvents,
  saveEvents,
  loadPendingSubmissions,
  savePendingSubmissions,
  loadInstaSettings,
  saveInstaSettings,
  loadTickerLines,
  saveTickerLines,
  resetDemoData,
} from './utils/storage';
import { isSupabaseConfigured } from './lib/supabase';
import {
  fetchEvents,
  fetchPendingSubmissions,
  fetchInstaSettings,
  saveInstaSettingsRemote,
  createEvent,
  updateEventById,
  deleteEventById,
  setFeaturedEventById,
  createSubmission,
  deleteSubmissionById,
} from './services/newsroomApi';

const TAPE_ROTATIONS = [-1.6, 1.2, -1.1, 1.5, -0.8, 1.3];
const TAPE_COLORS = ['yellow', 'cyan', 'pink', 'kraft'];

export default function App() {
  const [events, setEvents] = useState(() => loadEvents());
  const [pendingSubmissions, setPendingSubmissions] = useState(() =>
    loadPendingSubmissions()
  );
  const [instaSettings, setInstaSettings] = useState(() => loadInstaSettings());
  const [tickerLines, setTickerLines] = useState(() => loadTickerLines());
  const [activeTab, setActiveTab] = useState('scoop');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [happeningsFilter, setHappeningsFilter] = useState('all');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);

  useEffect(() => {
    saveEvents(events);
  }, [events]);

  useEffect(() => {
    savePendingSubmissions(pendingSubmissions);
  }, [pendingSubmissions]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;
    (async () => {
      const [remoteEvents, remotePending, remoteInsta] = await Promise.all([
        fetchEvents(),
        fetchPendingSubmissions(),
        fetchInstaSettings(),
      ]);
      if (!cancelled) {
        if (remoteEvents.length > 0) setEvents(remoteEvents);
        setPendingSubmissions(remotePending);
        if (remoteInsta) setInstaSettings(remoteInsta);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const featuredEvent = useMemo(() => {
    return events.find((e) => e.isFeatured) || events[0];
  }, [events]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((evt) => {
      if (!q) return true;
      return (
        evt.title.toLowerCase().includes(q) ||
        (evt.location && evt.location.toLowerCase().includes(q)) ||
        (evt.description && evt.description.toLowerCase().includes(q)) ||
        (evt.tags && evt.tags.some((t) => t.toLowerCase().includes(q)))
      );
    });
  }, [events, searchQuery]);

  const recentFeedEvents = useMemo(() => {
    if (searchQuery.trim()) return filteredEvents;
    return filteredEvents.filter(
      (e) => e.id !== featuredEvent?.id && e.category !== 'covered'
    );
  }, [filteredEvents, featuredEvent, searchQuery]);

  const tickerItems = useMemo(() => {
    if (tickerLines && tickerLines.length > 0) return tickerLines;
    const dynamicTitles = events.slice(0, 3).map((e) => `${e.title} (${e.dateTime})`);
    return [...dynamicTitles, ...TICKER_DEFAULTS];
  }, [events, tickerLines]);

  function handleQuickPost({ title, location, dateTime }) {
    const newEvt = {
      id: `evt-${Date.now()}`,
      title,
      category: 'event',
      dateTime,
      location,
      highlights: 'JUST LISTED',
      description: `Quick-posted to AKP Samachar! Head over to ${location} at ${dateTime}. Zero sign-ups required.`,
      tags: ['#JustListed', '#CampusEvent'],
      image: '',
      tapeColor: TAPE_COLORS[events.length % TAPE_COLORS.length],
      rotation: TAPE_ROTATIONS[events.length % TAPE_ROTATIONS.length],
      isFeatured: false,
      isFlyer: true,
      postedBy: 'Admin Corner',
      createdAt: new Date().toISOString(),
    };
    setEvents((prev) => [newEvt, ...prev]);
  }

  function handlePublishEvent(payload) {
    const newEvt = {
      ...payload,
      id: `evt-${Date.now()}`,
      rotation: TAPE_ROTATIONS[events.length % TAPE_ROTATIONS.length],
      createdAt: new Date().toISOString(),
    };
    setEvents((prev) => {
      const base = payload.isFeatured
        ? prev.map((e) => ({ ...e, isFeatured: false }))
        : prev;
      return [newEvt, ...base];
    });
    createEvent(newEvt);
  }

  function handleUpdateEvent(id, payload) {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          return { ...e, ...payload };
        }
        return payload.isFeatured ? { ...e, isFeatured: false } : e;
      })
    );
    updateEventById(id, payload);
  }

  function handleDeleteEvent(id) {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    deleteEventById(id);
  }

  function handleSetFeatured(id) {
    setEvents((prev) =>
      prev.map((e) => ({ ...e, isFeatured: e.id === id }))
    );
    setFeaturedEventById(id);
  }

  function handleVisitorSubmit(tip) {
    const newSub = {
      ...tip,
      id: `sub-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    setPendingSubmissions((prev) => [newSub, ...prev]);
    createSubmission(newSub);
  }

  function handleApproveSubmissionDirectly(sub) {
    handlePublishEvent({
      title: sub.title,
      category: sub.type === 'gossip' ? 'gossip' : 'event',
      dateTime: sub.dateTime || 'UPCOMING',
      location: sub.location || 'Campus',
      highlights: sub.type === 'gossip' ? 'READER SCOOP' : 'COMMUNITY EVENT',
      description: sub.description,
      tags: sub.tags || ['#CampusScoop'],
      image: sub.image || '',
      tapeColor: sub.type === 'gossip' ? 'pink' : 'cyan',
      isFeatured: false,
      isFlyer: !sub.image,
      postedBy: `Via ${sub.submittedBy || 'Anonymous'}`,
    });
    setPendingSubmissions((prev) => prev.filter((s) => s.id !== sub.id));
    deleteSubmissionById(sub.id);
  }

  function handleRemoveSubmission(id) {
    setPendingSubmissions((prev) => prev.filter((s) => s.id !== id));
    deleteSubmissionById(id);
  }

  function handleResetDemo() {
    const { events: resetEvts, pending, insta, ticker } = resetDemoData();
    setEvents(resetEvts);
    setPendingSubmissions(pending);
    setInstaSettings(insta);
    setTickerLines(ticker);
  }

  function handleSaveTickerLines(lines) {
    setTickerLines(lines);
    saveTickerLines(lines);
  }

  function handleSaveInstaSettings(nextSettings) {
    setInstaSettings(nextSettings);
    saveInstaSettings(nextSettings);
    saveInstaSettingsRemote(nextSettings);
  }

  return (
    <div className="coffee-stain" style={{ minHeight: '100vh', position: 'relative' }}>
      <Masthead
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenSubmit={() => setIsSubmitOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        pendingCount={pendingSubmissions.length}
        tickerItems={tickerItems}
        isAdmin={isAdmin}
      />

      <main
        className="main-container"
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '0 20px 48px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* VIEW 1: THE RECENT SCOOP (Main Front Page matching mockup) */}
        {activeTab === 'scoop' && (
          <>
            {!searchQuery.trim() && (
              <HeroSection
                featuredEvent={featuredEvent}
                onSelectEvent={setSelectedEvent}
                onOpenSubmit={() => setIsSubmitOpen(true)}
              />
            )}

            <div className="scoop-grid">
              {/* Left: Happening Near You / Recent Events */}
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    marginBottom: 18,
                  }}
                >
                  <h2
                    className="font-display"
                    style={{
                      margin: 0,
                      fontSize: 20,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {searchQuery.trim()
                      ? `SEARCH RESULTS (${recentFeedEvents.length})`
                      : 'HAPPENING NEAR YOU / RECENT EVENTS'}
                  </h2>
                  <div
                    style={{
                      height: 2,
                      background: 'var(--border-ink)',
                      flex: 1,
                      opacity: 0.75,
                    }}
                  />
                </div>

                {recentFeedEvents.length === 0 ? (
                  <div
                    style={{
                      border: '1.5px dashed var(--border-ink)',
                      background: 'var(--paper-card)',
                      padding: 28,
                      textAlign: 'center',
                    }}
                  >
                    <p style={{ margin: 0, fontWeight: 700 }}>
                      No events or gossip matched &quot;{searchQuery}&quot;.
                    </p>
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(215px, 1fr))',
                      gap: 18,
                    }}
                  >
                    {recentFeedEvents.map((evt) => (
                      <EventCard
                        key={evt.id}
                        event={evt}
                        onSelect={setSelectedEvent}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Mobile Phone Reel (Top) + Quick Tip Drop + 0% Logins Stamp */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <InstaPhoneWidget instaSettings={instaSettings} />
                <AdminCorner
                  onQuickPitch={handleVisitorSubmit}
                  onOpenFullSubmit={() => setIsSubmitOpen(true)}
                />
              </div>
            </div>

            {/* Crew / Team Section on Front Page */}
            {!searchQuery.trim() && <TeamSection />}
          </>
        )}

        {/* VIEW 2: CAMPUS HAPPENINGS */}
        {activeTab === 'happenings' && (
          <section style={{ padding: '24px 0' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
                borderBottom: '2px solid var(--border-ink)',
                paddingBottom: 12,
                marginBottom: 22,
              }}
            >
              <h2 className="font-display" style={{ margin: 0, fontSize: 28 }}>
                ALL CAMPUS HAPPENINGS &amp; SCOOPS
              </h2>

              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {[
                  { id: 'all', label: 'All' },
                  { id: 'event', label: 'Events' },
                  { id: 'gossip', label: 'Gossip & Pop-Ups' },
                  { id: 'broadcast', label: 'Broadcasts' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setHappeningsFilter(f.id)}
                    style={{
                      padding: '6px 12px',
                      border: '1.5px solid var(--border-ink)',
                      background:
                        happeningsFilter === f.id
                          ? 'var(--highlighter)'
                          : 'var(--paper-card)',
                      fontWeight: 700,
                      fontSize: 12.5,
                      cursor: 'pointer',
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: 20,
              }}
            >
              {filteredEvents
                .filter((e) =>
                  happeningsFilter === 'all' ? true : e.category === happeningsFilter
                )
                .map((evt) => (
                  <EventCard
                    key={evt.id}
                    event={evt}
                    onSelect={setSelectedEvent}
                  />
                ))}
            </div>
          </section>
        )}

        {/* VIEW 2B: PREVIOUS COVERED EVENTS (OUR WORK) */}
        {activeTab === 'covered' && (
          <section style={{ padding: '24px 0' }}>
            <div
              style={{
                borderBottom: '2px solid var(--border-ink)',
                paddingBottom: 12,
                marginBottom: 22,
              }}
            >
              <div
                className="font-mono-zine"
                style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-red)' }}
              >
                OUR WORK • PAST CAMPUS COVERAGE &amp; REELS
              </div>
              <h2 className="font-display" style={{ margin: '2px 0 0', fontSize: 28 }}>
                PREVIOUS COVERED EVENTS
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: 20,
              }}
            >
              {filteredEvents
                .filter((e) => e.category === 'covered')
                .map((evt) => (
                  <EventCard
                    key={evt.id}
                    event={evt}
                    onSelect={setSelectedEvent}
                  />
                ))}
            </div>
          </section>
        )}

        {/* VIEW 3: ADMIN BULLETIN (Only accessible when logged in) */}
        {activeTab === 'admin' && isAdmin && (
          <AdminPanel
            events={events}
            pendingSubmissions={pendingSubmissions}
            instaSettings={instaSettings}
            onSaveInstaSettings={handleSaveInstaSettings}
            tickerLines={tickerLines}
            onSaveTickerLines={handleSaveTickerLines}
            onPublishEvent={handlePublishEvent}
            onUpdateEvent={handleUpdateEvent}
            onDeleteEvent={handleDeleteEvent}
            onSetFeatured={handleSetFeatured}
            onApproveSubmissionDirectly={handleApproveSubmissionDirectly}
            onRemoveSubmission={handleRemoveSubmission}
            onResetDemo={handleResetDemo}
            onLogoutAdmin={() => {
              setIsAdmin(false);
              setActiveTab('scoop');
            }}
          />
        )}

        {/* VIEW 4: LIVE BROADCAST */}
        {activeTab === 'broadcast' && (
          <section style={{ padding: '24px 0' }}>
            <div
              style={{
                borderBottom: '2px solid var(--border-ink)',
                paddingBottom: 12,
                marginBottom: 22,
              }}
            >
              <div
                className="font-mono-zine"
                style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-red)' }}
              >
                THE AKP WEEKLY SHOW &amp; CAMPUS RADIO
              </div>
              <h2 className="font-display" style={{ margin: '2px 0 0', fontSize: 28 }}>
                LIVE BROADCAST &amp; CAMPUS SECRETS
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: 20,
              }}
            >
              {filteredEvents
                .filter((e) => e.category === 'broadcast' || e.category === 'gossip')
                .map((evt) => (
                  <EventCard
                    key={evt.id}
                    event={evt}
                    onSelect={setSelectedEvent}
                  />
                ))}
            </div>
          </section>
        )}

        {/* VIEW 5: OUR CREW */}
        {activeTab === 'team' && <TeamSection />}
      </main>

      <SubmitModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        onSubmitTip={handleVisitorSubmit}
      />

      <EventDetailModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onSuccess={() => {
          setIsAdmin(true);
          setIsAdminLoginOpen(false);
          setActiveTab('admin');
        }}
      />

      {/* Subtle Bottom-Right Corner Mic Trigger for Admin Login */}
      <button
        type="button"
        onClick={() => {
          if (isAdmin) {
            setActiveTab('admin');
          } else {
            setIsAdminLoginOpen(true);
          }
        }}
        title={isAdmin ? 'Open Admin Panel' : 'Newsroom Desk'}
        aria-label="Newsroom Admin Access"
        style={{
          position: 'fixed',
          bottom: 12,
          right: 14,
          width: 34,
          height: 34,
          borderRadius: '50%',
          border: '1.5px solid rgba(26, 24, 22, 0.25)',
          background: isAdmin ? 'var(--highlighter)' : 'rgba(251, 248, 241, 0.85)',
          boxShadow: '2px 2px 0 rgba(26, 24, 22, 0.14)',
          fontSize: 15,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 50,
          opacity: isAdmin ? 1 : 0.72,
          transition: 'opacity 0.15s ease, transform 0.15s ease',
        }}
      >
        🎙️
      </button>

      <style>{`
        @media (max-width: 920px) {
          .scoop-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-arrows {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
