import {
  INITIAL_EVENTS,
  INITIAL_PENDING_SUBMISSIONS,
  INITIAL_INSTA_SETTINGS,
  TICKER_DEFAULTS,
} from '../data/initialData';

const EVENTS_KEY = 'akp_samachar_events_v1';
const PENDING_KEY = 'akp_samachar_pending_v1';
const INSTA_KEY = 'akp_samachar_insta_v3';
const TICKER_KEY = 'akp_samachar_ticker_v1';

export function loadEvents() {
  try {
    const raw = localStorage.getItem(EVENTS_KEY);
    if (!raw) return INITIAL_EVENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_EVENTS;
  } catch {
    return INITIAL_EVENTS;
  }
}

export function saveEvents(events) {
  try {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadPendingSubmissions() {
  try {
    const raw = localStorage.getItem(PENDING_KEY);
    if (!raw) return INITIAL_PENDING_SUBMISSIONS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_PENDING_SUBMISSIONS;
  } catch {
    return INITIAL_PENDING_SUBMISSIONS;
  }
}

export function savePendingSubmissions(submissions) {
  try {
    localStorage.setItem(PENDING_KEY, JSON.stringify(submissions));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadInstaSettings() {
  try {
    const raw = localStorage.getItem(INSTA_KEY);
    if (!raw) return INITIAL_INSTA_SETTINGS;
    return { ...INITIAL_INSTA_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return INITIAL_INSTA_SETTINGS;
  }
}

export function saveInstaSettings(settings) {
  try {
    localStorage.setItem(INSTA_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadTickerLines() {
  try {
    const raw = localStorage.getItem(TICKER_KEY);
    if (!raw) return TICKER_DEFAULTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : TICKER_DEFAULTS;
  } catch {
    return TICKER_DEFAULTS;
  }
}

export function saveTickerLines(lines) {
  try {
    localStorage.setItem(TICKER_KEY, JSON.stringify(lines));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetDemoData() {
  saveEvents(INITIAL_EVENTS);
  savePendingSubmissions(INITIAL_PENDING_SUBMISSIONS);
  saveInstaSettings(INITIAL_INSTA_SETTINGS);
  saveTickerLines(TICKER_DEFAULTS);
  return {
    events: INITIAL_EVENTS,
    pending: INITIAL_PENDING_SUBMISSIONS,
    insta: INITIAL_INSTA_SETTINGS,
    ticker: TICKER_DEFAULTS,
  };
}
