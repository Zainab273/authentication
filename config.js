import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supUrl = 'https://yoapdaujpbrfqwjtexhk.supabase.co'
const supKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvYXBkYXVqcGJyZnF3anRleGhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEzMDc1MTcsImV4cCI6MjA3Njg4MzUxN30.T_hwN8Xzly12J_p2FxUGlIG-MLUMbmtvs48hMHtuPKU'

const supabase = createClient(supUrl, supKey)

export default supabase
