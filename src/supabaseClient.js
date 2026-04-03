import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dummy-url.supabase.co'
const supabaseKey = 'dummy-key'
export const supabase = createClient(supabaseUrl, supabaseKey)