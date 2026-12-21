-- Lomia Energy: News / press releases, and photo storage for products and news.
-- Run once in Supabase > SQL Editor, AFTER 1-supabase-schema.sql. Safe to re-run.

-- 1. News posts ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' AND char_length(slug) <= 120),
  title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 200),
  excerpt text NOT NULL DEFAULT '' CHECK (char_length(excerpt) <= 400),
  body text NOT NULL DEFAULT '' CHECK (char_length(body) <= 60000),
  category text NOT NULL DEFAULT 'news' CHECK (category IN ('press-release', 'project-story', 'guide', 'news')),
  cover_image_url text,
  attachment_url text,
  attachment_name text,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_at timestamptz,
  author_name text NOT NULL DEFAULT 'Lomia Energy' CHECK (char_length(author_name) <= 120),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS posts_published_idx ON public.posts (published_at DESC) WHERE status = 'published';

CREATE OR REPLACE FUNCTION public.touch_post_updated_at() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at := now(); RETURN NEW; END; $$;
DROP TRIGGER IF EXISTS posts_touch_updated_at ON public.posts;
CREATE TRIGGER posts_touch_updated_at BEFORE UPDATE ON public.posts FOR EACH ROW EXECUTE FUNCTION public.touch_post_updated_at();

GRANT SELECT ON public.posts TO anon, authenticated;
GRANT ALL ON public.posts TO service_role;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can read published posts" ON public.posts;
CREATE POLICY "Anyone can read published posts" ON public.posts FOR SELECT TO anon, authenticated
  USING (status = 'published' AND published_at IS NOT NULL AND published_at <= now());

-- 2. Photo and file storage ---------------------------------------------------
-- One public bucket. Product photos (products/) are managed by administrators;
-- news photos and PDFs (news/) by administrators and moderators.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('site-media', 'site-media', true, 5242880, ARRAY['image/webp', 'image/jpeg', 'image/png', 'application/pdf'])
ON CONFLICT (id) DO UPDATE SET public = true, file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/webp', 'image/jpeg', 'image/png', 'application/pdf'];

DROP POLICY IF EXISTS "Staff add site media" ON storage.objects;
DROP POLICY IF EXISTS "Staff replace site media" ON storage.objects;
DROP POLICY IF EXISTS "Staff remove site media" ON storage.objects;

CREATE POLICY "Staff add site media" ON storage.objects FOR INSERT TO authenticated WITH CHECK (
  bucket_id = 'site-media' AND (
    ((storage.foldername(name))[1] = 'products' AND (select public.has_role((select auth.uid()), 'admin')))
    OR ((storage.foldername(name))[1] = 'news' AND ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'moderator'))))
  ));
CREATE POLICY "Staff replace site media" ON storage.objects FOR UPDATE TO authenticated USING (
  bucket_id = 'site-media' AND (
    ((storage.foldername(name))[1] = 'products' AND (select public.has_role((select auth.uid()), 'admin')))
    OR ((storage.foldername(name))[1] = 'news' AND ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'moderator'))))
  ));
CREATE POLICY "Staff remove site media" ON storage.objects FOR DELETE TO authenticated USING (
  bucket_id = 'site-media' AND (
    ((storage.foldername(name))[1] = 'products' AND (select public.has_role((select auth.uid()), 'admin')))
    OR ((storage.foldername(name))[1] = 'news' AND ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'moderator'))))
  ));
