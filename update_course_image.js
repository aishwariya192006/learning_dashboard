import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
);

async function run() {
  const { data, error } = await supabase
    .from('courses')
    .update({ thumbnail: '/images/web_optimization.png' })
    .ilike('title', '%Web Performance Optimization%');

  if (error) {
    console.error("Error updating course", error);
  } else {
    console.log("Updated course successfully. Affected rows if any: ", data);
  }
}
run();
