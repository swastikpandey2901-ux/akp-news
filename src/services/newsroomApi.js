import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  loadEvents,
  saveEvents,
  loadPendingSubmissions,
  savePendingSubmissions,
  loadInstaSettings,
  saveInstaSettings,
  resetDemoData,
} from '../utils/storage';

function toEventModel(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category || 'event',
    dateTime: row.date_time || '',
    location: row.location || '',
    highlights: row.highlights || '',
    description: row.description || '',
    tags: Array.isArray(row.tags) ? row.tags : [],
    image: row.image || '',
    tapeColor: row.tape_color || 'yellow',
    rotation: typeof row.rotation === 'number' ? row.rotation : -1,
    isFeatured: Boolean(row.is_featured),
    isFlyer: Boolean(row.is_flyer),
    registrationLink: row.registration_link || '',
    contactNumber: row.contact_number || '',
    postedBy: row.posted_by || 'AKP Editorial',
    createdAt: row.created_at,
  };
}

function toEventRow(evt) {
  return {
    id: evt.id,
    title: evt.title,
    category: evt.category || 'event',
    date_time: evt.dateTime || 'UPCOMING • TBA',
    location: evt.location || 'Campus Quad',
    highlights: evt.highlights || '',
    description: evt.description || '',
    tags: Array.isArray(evt.tags) ? evt.tags : [],
    image: evt.image || '',
    tape_color: evt.tapeColor || 'yellow',
    rotation: typeof evt.rotation === 'number' ? evt.rotation : -1,
    is_featured: Boolean(evt.isFeatured),
    is_flyer: Boolean(evt.isFlyer),
    registration_link: evt.registrationLink || '',
    contact_number: evt.contactNumber || '',
    posted_by: evt.postedBy || 'AKP Editorial',
    created_at: evt.createdAt || new Date().toISOString(),
  };
}

function toSubmissionModel(row) {
  return {
    id: row.id,
    type: row.type || 'event',
    title: row.title,
    description: row.description || '',
    location: row.location || '',
    dateTime: row.date_time || '',
    tags: Array.isArray(row.tags) ? row.tags : [],
    image: row.image || '',
    submittedBy: row.submitted_by || 'Anonymous Insider',
    submittedAt: row.submitted_at,
  };
}

function toSubmissionRow(sub) {
  return {
    id: sub.id,
    type: sub.type || 'event',
    title: sub.title,
    description: sub.description || '',
    location: sub.location || 'Campus (TBA)',
    date_time: sub.dateTime || 'UPCOMING',
    tags: Array.isArray(sub.tags) ? sub.tags : [],
    image: sub.image || '',
    submitted_by: sub.submittedBy || 'Anonymous Insider',
    submitted_at: sub.submittedAt || new Date().toISOString(),
  };
}

export async function uploadPhoto(file) {
  if (!file) return '';

  if (isSupabaseConfigured && supabase) {
    try {
      const ext = file.name?.split('.').pop() || 'jpg';
      const filePath = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage
        .from('event-photos')
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (!error) {
        const { data } = supabase.storage
          .from('event-photos')
          .getPublicUrl(filePath);
        if (data?.publicUrl) return data.publicUrl;
      }
    } catch {
      // Fallback to DataURL below if bucket upload fails
    }
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

export async function fetchEvents() {
  if (!isSupabaseConfigured || !supabase) {
    return loadEvents();
  }

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data) {
    return loadEvents();
  }

  if (data.length === 0) {
    return [];
  }

  return data.map(toEventModel);
}

export async function createEvent(evt) {
  if (isSupabaseConfigured && supabase) {
    if (evt.isFeatured) {
      await supabase.from('events').update({ is_featured: false }).eq('is_featured', true);
    }
    const { error } = await supabase.from('events').insert(toEventRow(evt));
    if (error) {
      console.error('Supabase insert event error:', error.message);
    }
  }
}

export async function updateEventById(id, payload) {
  if (isSupabaseConfigured && supabase) {
    if (payload.isFeatured) {
      await supabase.from('events').update({ is_featured: false }).eq('is_featured', true);
    }
    const { error } = await supabase
      .from('events')
      .update({
        title: payload.title,
        category: payload.category,
        date_time: payload.dateTime,
        location: payload.location,
        highlights: payload.highlights,
        description: payload.description,
        tags: payload.tags,
        image: payload.image,
        tape_color: payload.tapeColor,
        is_featured: Boolean(payload.isFeatured),
        is_flyer: Boolean(payload.isFlyer),
        registration_link: payload.registrationLink || '',
        contact_number: payload.contactNumber || '',
        posted_by: payload.postedBy,
      })
      .eq('id', id);

    if (error) {
      console.error('Supabase update event error:', error.message);
    }
  }
}

export async function deleteEventById(id) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('events').delete().eq('id', id);
    if (error) {
      console.error('Supabase delete event error:', error.message);
    }
  }
}

export async function setFeaturedEventById(id) {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('events').update({ is_featured: false }).eq('is_featured', true);
    await supabase.from('events').update({ is_featured: true }).eq('id', id);
  }
}

export async function fetchPendingSubmissions() {
  if (!isSupabaseConfigured || !supabase) {
    return loadPendingSubmissions();
  }

  const { data, error } = await supabase
    .from('pending_submissions')
    .select('*')
    .order('submitted_at', { ascending: false });

  if (error || !data) {
    return loadPendingSubmissions();
  }

  return data.map(toSubmissionModel);
}

export async function createSubmission(sub) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('pending_submissions')
      .insert(toSubmissionRow(sub));
    if (error) {
      console.error('Supabase insert submission error:', error.message);
    }
  }
}

export async function deleteSubmissionById(id) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('pending_submissions')
      .delete()
      .eq('id', id);
    if (error) {
      console.error('Supabase delete submission error:', error.message);
    }
  }
}

export function persistLocalFallback(events, pending) {
  saveEvents(events);
  savePendingSubmissions(pending);
}

export async function fetchInstaSettings() {
  if (!isSupabaseConfigured || !supabase) {
    return loadInstaSettings();
  }

  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 'main')
    .maybeSingle();

  if (error || !data) {
    return loadInstaSettings();
  }

  return {
    handle: data.insta_handle || '@akp.samachar',
    profileUrl: data.insta_profile_url || 'https://www.instagram.com/',
    reelUrl: data.reel_url || '',
    caption: data.caption || '',
  };
}

export async function saveInstaSettingsRemote(settings) {
  saveInstaSettings(settings);
  if (isSupabaseConfigured && supabase) {
    await supabase.from('site_settings').upsert({
      id: 'main',
      insta_handle: settings.handle,
      insta_profile_url: settings.profileUrl,
      reel_url: settings.reelUrl,
      caption: settings.caption || '',
      updated_at: new Date().toISOString(),
    });
  }
}

export function resetLocalDemo() {
  return resetDemoData();
}
