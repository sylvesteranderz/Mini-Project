-- ==============================================================================
-- SERVLINK / LOCALFIX — SUPABASE STORAGE SETUP (PHASE 3)
-- Run this in Supabase SQL Editor to configure storage buckets and security policies
-- ==============================================================================

-- 1. Create storage buckets
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('job-attachments', 'job-attachments', true),
  ('provider-media', 'provider-media', true),
  ('verification-docs', 'verification-docs', false)
ON CONFLICT (id) DO NOTHING;

-- 2. Storage Policies for job-attachments
CREATE POLICY "Public read for job attachments"
ON storage.objects FOR SELECT
USING (bucket_id = 'job-attachments');

CREATE POLICY "Authenticated users can upload job attachments"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'job-attachments' AND auth.role() = 'authenticated');

-- 3. Storage Policies for provider-media (portfolio, avatars, covers)
CREATE POLICY "Public read for provider media"
ON storage.objects FOR SELECT
USING (bucket_id = 'provider-media');

CREATE POLICY "Authenticated users can upload provider media"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'provider-media' AND auth.role() = 'authenticated');

CREATE POLICY "Users can update their own provider media"
ON storage.objects FOR UPDATE
USING (bucket_id = 'provider-media' AND auth.uid()::text = (storage.foldername(name))[1]);

-- 4. Storage Policies for verification-docs (Private)
CREATE POLICY "Users can read their own verification docs"
ON storage.objects FOR SELECT
USING (bucket_id = 'verification-docs' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can upload their own verification docs"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'verification-docs' AND auth.uid()::text = (storage.foldername(name))[1]);
