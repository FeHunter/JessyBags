import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jrxdgxvgbwkzclwryzmn.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpyeGRneHZnYndremNsd3J5em1uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAyOTAxNTcsImV4cCI6MjA3NTg2NjE1N30.SZUffB5rVIBNVRH0YPvAsIOihEdKoEDXK4BWf3y61lE';

export const supabase = createClient(supabaseUrl, supabaseKey);