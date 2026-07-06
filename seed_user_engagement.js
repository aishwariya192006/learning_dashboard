import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
);

async function seedUserData() {
  console.log('--- Seeding Engagement & Gamification Data ---');
  
  // Get all users
  const { data: users } = await supabase.from('profiles').select('id, full_name');
  
  if (!users || users.length === 0) {
    console.log('No users found to seed stats for.');
    process.exit(0);
  }

  for (const user of users) {
    // 1. Update Profile with XP, Level, Streak
    const { error: profileErr } = await supabase
      .from('profiles')
      .update({
        xp: 2450,
        level: 12,
        streak_count: 8,
        last_active: new Date().toISOString(),
        bio: "Skill Universe explorer navigating through multi-domain constellations."
      })
      .eq('id', user.id);

    if (profileErr) console.error('Error updating profile:', profileErr);

    // 2. Add Daily Tasks
    const tasks = [
      { user_id: user.id, task_name: "Complete 1 Module", is_completed: true, xp_reward: 100 },
      { user_id: user.id, task_name: "Watch 30 mins of video", is_completed: false, xp_reward: 50 },
      { user_id: user.id, task_name: "Self-assessment quiz", is_completed: false, xp_reward: 150 },
      { user_id: user.id, task_name: "Update learning path", is_completed: true, xp_reward: 50 }
    ];

    // Check if daily_tasks table exists or use a generic 'user_meta' or similar
    // For this app, I'll assume we can use a new table 'daily_tasks'
    await supabase.from('daily_tasks').delete().eq('user_id', user.id);
    await supabase.from('daily_tasks').insert(tasks);

    // 3. Update Skill Meters (Category-wise progress)
    // This is derived from user_progress, so we just need to ensure some progress exists
    const { data: courses } = await supabase.from('courses').select('id').limit(5);
    
    if (courses) {
      const progress = courses.map(c => ({
        user_id: user.id,
        course_id: c.id,
        completed_modules: Math.floor(Math.random() * 4),
        last_watched_at: new Date().toISOString()
      }));
      
      await supabase.from('user_progress').upsert(progress, { onConflict: 'user_id,course_id' });
    }

    console.log(`Seeded engagement data for ${user.full_name}`);
  }

  console.log('--- ENGAGEMENT SEED COMPLETE ---');
  process.exit(0);
}

seedUserData();
