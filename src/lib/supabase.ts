import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://itjzzrcmeqhptkubjppc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0anp6cmNtZXFocHRrdWJqcHBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMxNjAyMTIsImV4cCI6MjA5ODczNjIxMn0.d8fPVI6D5kzQQI9tSYw7Ap9V5jwBj1NkwKYtIX2XPAQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);