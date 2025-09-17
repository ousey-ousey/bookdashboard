import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://rdsvwwgymlqbbukjzjtc.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkc3Z3d2d5bWxxYmJ1a2p6anRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMTQxMDMsImV4cCI6MjA3MzY5MDEwM30.7eYo7FPm6CaAY9urclZtExAR6UxSyBRRuXDDzQEIRJ0";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
