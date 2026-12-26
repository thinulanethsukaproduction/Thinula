-- =====================================================================
-- Thinula Nethsuka Production — v3.0 Realtime Live Sync Schema
-- Paste into Supabase Dashboard -> SQL Editor -> Run.
-- Safe to run multiple times (idempotent).
-- =====================================================================

-- 1. Central Realtime Key-Value Sync Table
CREATE TABLE IF NOT EXISTS public.studio_sync (
  key TEXT PRIMARY KEY,
  data JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Grants
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.studio_sync TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.studio_sync TO authenticated;

-- Enable Row-Level Security
ALTER TABLE public.studio_sync ENABLE ROW LEVEL SECURITY;

-- Drop old policies if re-running
DROP POLICY IF EXISTS "public_read_studio_sync" ON public.studio_sync;
DROP POLICY IF EXISTS "auth_manage_studio_sync" ON public.studio_sync;

-- Public reads ONLY public catalog/showcase keys (no private bookings/quotes/PII)
CREATE POLICY "public_read_studio_sync"
  ON public.studio_sync FOR SELECT
  TO anon, authenticated
  USING (
    key IN (
      'portfolio',
      'videos',
      'offers',
      'reviews',
      'announcements',
      'availability',
      'settings',
      'albums_public'
    )
  );

-- Authenticated Admins have full CRUD
CREATE POLICY "auth_manage_studio_sync"
  ON public.studio_sync FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Enable Realtime WebSocket updates
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'studio_sync'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.studio_sync;
  END IF;
END $$;

-- Seed default keys (never overwrites existing data)
INSERT INTO public.studio_sync (key, data) VALUES
  ('portfolio', '[]'::jsonb),
  ('videos', '[]'::jsonb),
  ('offers', '[]'::jsonb),
  ('reviews', '[]'::jsonb),
  ('announcements', '{"enabled":false,"en":"Now accepting 2027 bookings across Sri Lanka — Multi-Camera Live Broadcast, 4K/8K Cinema & Editorial Photography.","si":"2027 වසරේ උත්සව සඳහා දිවයින පුරා දින වෙන්කිරීම් දැන් විවෘතයි — බහු-කැමරා සජීවී විකාශන, 4K/8K සිනමා සහ ඡායාරූපකරණය."}'::jsonb),
  ('availability', '[]'::jsonb),
  ('bookings', '[]'::jsonb),
  ('quotes', '[]'::jsonb),
  ('albums', '[]'::jsonb),
  ('equipment', '[]'::jsonb),
  ('activity', '[]'::jsonb),
  ('settings', '{"seasonal":"none"}'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- 2. Safe Anonymous RPC: Submit Public Booking Inquiry
CREATE OR REPLACE FUNCTION public.submit_public_booking(booking jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_list jsonb;
  new_item jsonb;
BEGIN
  SELECT COALESCE(data, '[]'::jsonb) INTO current_list
  FROM public.studio_sync WHERE key = 'bookings';

  new_item := booking || jsonb_build_object(
    'id', COALESCE(booking->>'id', gen_random_uuid()::text),
    'status', 'new',
    'created_at', now()::text
  );

  INSERT INTO public.studio_sync (key, data, updated_at)
  VALUES ('bookings', jsonb_build_array(new_item) || current_list, now())
  ON CONFLICT (key) DO UPDATE
    SET data = jsonb_build_array(new_item) || COALESCE(studio_sync.data, '[]'::jsonb),
        updated_at = now();

  RETURN jsonb_build_object('ok', true, 'id', new_item->>'id');
END;
$$;

-- 3. Safe Anonymous RPC: Submit Public Client Review (Pending Admin Approval)
CREATE OR REPLACE FUNCTION public.submit_public_review(review jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_list jsonb;
  new_item jsonb;
BEGIN
  SELECT COALESCE(data, '[]'::jsonb) INTO current_list
  FROM public.studio_sync WHERE key = 'reviews';

  new_item := review || jsonb_build_object(
    'id', COALESCE(review->>'id', gen_random_uuid()::text),
    'approved', false,
    'source', COALESCE(review->>'source', 'website'),
    'created_at', now()::text
  );

  INSERT INTO public.studio_sync (key, data, updated_at)
  VALUES ('reviews', jsonb_build_array(new_item) || current_list, now())
  ON CONFLICT (key) DO UPDATE
    SET data = jsonb_build_array(new_item) || COALESCE(studio_sync.data, '[]'::jsonb),
        updated_at = now();

  RETURN jsonb_build_object('ok', true, 'id', new_item->>'id');
END;
$$;

GRANT EXECUTE ON FUNCTION public.submit_public_booking(jsonb) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_public_review(jsonb) TO anon, authenticated;
