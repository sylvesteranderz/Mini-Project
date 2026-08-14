-- ==============================================================================
-- SERVLINK / LOCALFIX — SEED DATA SCRIPT (PHASE 2)
-- Run this after running supabase_schema.sql to insert demo providers & reviews
-- ==============================================================================

-- Reviews for demo providers
INSERT INTO public.reviews (worker_id, author_name, rating, comment, created_at)
VALUES
  ('provider-kwame-plumbing', 'Akosua', 5, 'Came early, fixed the issue quickly, and explained everything clearly.', now() - interval '25 days'),
  ('provider-kwame-plumbing', 'Samuel', 5, 'Responsive and professional. The pricing was clear before he arrived.', now() - interval '32 days'),
  ('provider-mubarak-barber', 'Nana', 5, 'Professional, punctual, and the cut was exactly what I wanted.', now() - interval '22 days'),
  ('provider-ama-cleaning', 'Esi', 4, 'Reliable team and very thorough with the cleanup.', now() - interval '29 days'),
  ('provider-joel-mechanic', 'Kofi', 5, 'Solved the issue on-site and kept me updated throughout.', now() - interval '21 days'),
  ('provider-joy-photography', 'Mina', 5, 'Beautiful light, quick delivery, and excellent direction on set.', now() - interval '33 days'),
  ('provider-evelyn-tutor', 'Jeffery', 5, 'Very patient and structured. Helped me improve quickly.', now() - interval '38 days')
ON CONFLICT DO NOTHING;
