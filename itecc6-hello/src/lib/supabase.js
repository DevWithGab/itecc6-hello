import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gkixotosgalgdfjmzwwc.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdraXhvdG9zZ2FsZ2Rmam16d3djIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMTczMDUsImV4cCI6MjA5MTY5MzMwNX0.-Igu6EyPq6I5txGiNplz2LbHYGedaRmue4Pj5OpZEnA'

export const supabase = createClient(supabaseUrl, supabaseKey)