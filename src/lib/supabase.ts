import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  'https://itjzzrcmeqhptkubjppc.supabase.co',
  'eyJhbGciOiJIUzI1NilsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0anp6cmNtZXFocHRrdWJqcHBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDMxODU2ODIsImV4cCI6MjA1ODc2MTY4Mn0.d8fPVI6D5kzQQI9tSYw7Ap9V5jwBj1NkwKYtIX2XPAQ'
)