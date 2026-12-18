import { INITIAL_EVENTS, INITIAL_PENDING_SUBMISSIONS } from '../data/initialData';

const EVENTS_KEY = 'akp_samachar_events_v1';
const PENDING_KEY = 'akp_samachar_pending_v1';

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

export function resetDemoData() {
  saveEvents(INITIAL_EVENTS);
  savePendingSubmissions(INITIAL_PENDING_SUBMISSIONS);
  return {
    events: INITIAL_EVENTS,
    pending: INITIAL_PENDING_SUBMISSIONS,
  };
}
