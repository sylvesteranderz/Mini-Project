import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || "https://rxdimfxdsksfkexotega.supabase.co";
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ4ZGltZnhkc2tzZmtleG90ZWdhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQxOTA4OTgsImV4cCI6MjA5OTc2Njg5OH0.E3JZlUARW9BQQGOf-6yjlKWBGt4L0qg-1m5WaAVjvBk";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
