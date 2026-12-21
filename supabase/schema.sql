-- ============================================================
-- THE AKP SAMACHAR — Supabase Schema
-- Run this in your Supabase Dashboard -> SQL Editor
-- ============================================================

-- 1. Published Events & Stories Table
CREATE TABLE IF NOT EXISTS public.events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'event',
  date_time TEXT NOT NULL DEFAULT 'UPCOMING • TBA',
  location TEXT NOT NULL DEFAULT 'Campus Quad',
  highlights TEXT DEFAULT '',
  description TEXT DEFAULT '',
  tags TEXT[] DEFAULT ARRAY['#AKPSamachar'],
  image TEXT DEFAULT '',
  tape_color TEXT NOT NULL DEFAULT 'yellow',
  rotation REAL NOT NULL DEFAULT -1.0,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_flyer BOOLEAN NOT NULL DEFAULT FALSE,
  registration_link TEXT DEFAULT '',
  contact_number TEXT DEFAULT '',
  posted_by TEXT DEFAULT 'AKP Editorial',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- If you already created the events table earlier, run:
-- ALTER TABLE public.events ADD COLUMN IF NOT EXISTS registration_link TEXT DEFAULT '';
-- ALTER TABLE public.events ADD COLUMN IF NOT EXISTS contact_number TEXT DEFAULT '';

-- Site Settings (Instagram handle, profile URL, featured reel URL)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY,
  insta_handle TEXT NOT NULL DEFAULT '@akp.samachar',
  insta_profile_url TEXT NOT NULL DEFAULT 'https://www.instagram.com/',
  reel_url TEXT NOT NULL DEFAULT '',
  caption TEXT DEFAULT 'Watch our latest campus reel live!',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read site settings"
  ON public.site_settings FOR SELECT
  USING (true);

CREATE POLICY "Admin manage site settings"
  ON public.site_settings FOR ALL
  USING (true)
  WITH CHECK (true);

-- 2. Visitor-Submitted Gossip & Event Queue (Moderated by Admin)
CREATE TABLE IF NOT EXISTS public.pending_submissions (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL DEFAULT 'event',
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT DEFAULT 'Campus (TBA)',
  date_time TEXT DEFAULT 'UPCOMING',
  tags TEXT[] DEFAULT ARRAY['#CampusScoop'],
  image TEXT DEFAULT '',
  submitted_by TEXT DEFAULT 'Anonymous Insider',
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Enable Row Level Security
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pending_submissions ENABLE ROW LEVEL SECURITY;

-- Public can read all published events
CREATE POLICY "Public read events"
  ON public.events FOR SELECT
  USING (true);

-- Public can submit gossip/events to the pending queue (no login needed)
CREATE POLICY "Public insert pending submissions"
  ON public.pending_submissions FOR INSERT
  WITH CHECK (true);

-- Note: For production admin security, replace the policies below with
-- authenticated admin checks (e.g., auth.role() = 'authenticated') or an Edge Function.
CREATE POLICY "Admin manage events"
  ON public.events FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin manage pending submissions"
  ON public.pending_submissions FOR ALL
  USING (true)
  WITH CHECK (true);

-- 4. Storage Bucket for Event & Gossip Photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('event-photos', 'event-photos', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read event photos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'event-photos');

CREATE POLICY "Public upload event photos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'event-photos');
