import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ynypgponqegpculfpevx.supabase.co';
const supabaseAnonKey = 'sb_publishable_IRHmlP0l496mdFtT2LF2KQ_B4_PG_bL';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  console.log('Testing Supabase connection...');
  try {
    const { data, error } = await supabase.from('courses').select('*').limit(1);
    if (error) {
      console.error('Error connecting to Supabase:', error.message);
    } else {
      console.log('Successfully connected! Found data:', data);
    }
  } catch (err) {
    console.error('Exception during connection test:', err);
  }
}

testConnection();
