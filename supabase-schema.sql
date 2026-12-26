-- ============================================================
-- Thinula Nethsuka Production — Supabase Database Schema
-- Paste this entire file into Supabase Dashboard -> SQL Editor
-- and click "Run".
-- ============================================================

-- 1. Quotation Inquiries (public insert, admin read/update/delete)
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  event_type TEXT NOT NULL,
  package_name TEXT,
  event_date DATE,
  location TEXT,
  resolution TEXT,
  services TEXT[] DEFAULT '{}',
  notes TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'quoted', 'confirmed', 'archived'))
);

-- 2. Availability Dates (public read, admin manage)
CREATE TABLE IF NOT EXISTS public.availability (
  event_date DATE PRIMARY KEY,
  status TEXT NOT NULL CHECK (status IN ('booked', 'tentative')),
  note TEXT,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 3. Portfolio Gallery Items (public read, admin manage)
CREATE TABLE IF NOT EXISTS public.portfolio_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('live', 'camera', 'ceremony', 'weddings', 'drone')),
  image_url TEXT NOT NULL,
  caption TEXT
);

-- 4. Verified Client / Google Reviews (public read approved, admin manage)
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  client_name TEXT NOT NULL,
  event_label TEXT,
  rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT NOT NULL,
  source TEXT DEFAULT 'Google',
  approved BOOLEAN DEFAULT false NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Public Policies
CREATE POLICY "Public can submit inquiries"
  ON public.inquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can read availability"
  ON public.availability FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can read portfolio"
  ON public.portfolio_items FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can read approved reviews"
  ON public.reviews FOR SELECT
  TO anon, authenticated
  USING (approved = true);

-- Admin (Authenticated Users) Full Access Policies
CREATE POLICY "Admins manage inquiries"
  ON public.inquiries FOR ALL
  TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "Admins manage availability"
  ON public.availability FOR ALL
  TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "Admins manage portfolio"
  ON public.portfolio_items FOR ALL
  TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "Admins manage reviews"
  ON public.reviews FOR ALL
  TO authenticated
  USING (true) WITH CHECK (true);

-- Storage Bucket for Portfolio Uploads
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio', 'portfolio', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can view portfolio images"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio');

CREATE POLICY "Admins can upload portfolio images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'portfolio');

CREATE POLICY "Admins can delete portfolio images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'portfolio');
