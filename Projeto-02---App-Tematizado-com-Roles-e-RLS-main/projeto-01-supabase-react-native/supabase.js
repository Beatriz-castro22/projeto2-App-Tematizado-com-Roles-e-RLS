import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zsjsxvzkdciiovcawbip.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpzanN4dnprZGNpaW92Y2F3YmlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExNzc1MTgsImV4cCI6MjA5Njc1MzUxOH0.VjWx6E9Cm6VTWlan4FgO3qrs1Dsi-ji2cjtdP30HO0s";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);