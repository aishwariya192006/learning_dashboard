import fs from 'fs';

const coursesList = [
  // Web Development
  "HTML Basics", "CSS Fundamentals", "JavaScript Essentials", "Responsive Web Design", "Git & GitHub Basics", "Bootstrap Basics", "Tailwind CSS", "DOM Manipulation", "Web Accessibility Basics", "Web Performance Optimization",
  // Frontend Development
  "React Basics", "React Hooks", "Advanced React", "Redux Fundamentals", "Next.js Basics", "TypeScript for Beginners", "UI/UX Design Basics", "Figma for Developers", "Animation in Web (CSS + JS)", "Frontend Project Building",
  // Backend Development
  "Node.js Basics", "Express.js Fundamentals", "REST API Development", "MongoDB Basics", "SQL for Developers", "Authentication (JWT)", "Backend Architecture Basics", "File Upload Systems", "API Security Basics", "Microservices Introduction",
  // Data Science & AI
  "Python Basics", "Data Analysis with Python", "NumPy & Pandas", "Data Visualization", "Statistics for Data Science", "Machine Learning Basics", "Deep Learning Intro", "NLP Basics", "Computer Vision Basics", "AI Project Building",
  // Programming & DSA
  "C Programming Basics", "Java Programming", "Python Programming", "Data Structures Basics", "Algorithms Basics", "Problem Solving Techniques", "Recursion & Backtracking", "Dynamic Programming", "Competitive Programming Intro", "System Design Basics"
];

const validYoutubeIds = [
  "pQN-pnXPaVg", "UB1O30fR-EE", "srvUrASNj0s", "1PnVor36_40", "nSst4-W6scE",
  "yfoY53QXEnI", "upDLs1sn7g4", "s9wW2PpJZ8g", "xKlsrk_S9_A", "1as7Y-GZ-24",
  "8JJ101D3knE", "0fKg7e37bQE", "lCxcTsOHrjo", "hQAHSlTtcmY", "Ke90Tje7VS0",
  "O6P86uwfdFE", "0W6i5LYKCSI", "5LrDIWkKvjE", "wm5gMKuwSYk", "TlB_eWDSMt4",
  "L72fhGm1tfE", "lsMQRaeKNDk", "7S_tz1z_5bA", "rfscVS0vtbw", "QUT1VHiLmmI",
  "F6kmIpWWEdU", "Gv9_4yMHFhI", "2N67LghmST0", "hLgdAhuzPl0"
];

const categories = [
  "Web Development", "Frontend Development", "Backend Development", "Data Science & AI", "Programming & DSA"
];

const levels = ["Beginner", "Intermediate", "Advanced"];

let coursesData = [];
coursesList.forEach((title, index) => {
  const categoryIndex = Math.floor(index / 10);
  const category = categories[categoryIndex];
  
  let level = "Beginner";
  if (index % 10 >= 4 && index % 10 <= 7) level = "Intermediate";
  if (index % 10 > 7) level = "Advanced";

  const duration = 120 + Math.floor(Math.random() * 80);

  const modules = [];
  for (let m = 1; m <= 4; m++) {
    const vId = validYoutubeIds[Math.floor(Math.random() * validYoutubeIds.length)];
    modules.push({
      title: `${title} - Module ${m}`,
      description: `Comprehensive overview of ${title} module ${m}.`,
      video_id: vId,
      duration: 15 + Math.floor(Math.random() * 15)
    });
  }

  coursesData.push({
    title,
    description: `Complete guide on ${title}. Structured for practical learning.`,
    category,
    level,
    total_duration: duration,
    thumbnail: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?auto=format&fit=crop&q=80&w=800`,
    modules
  });
});

const seederCode = `
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
);

const coursesData = ${JSON.stringify(coursesData, null, 2)};

async function seed() {
  console.log('--- Starting Strict Seeding (50 Courses) ---');
  
  try {
    const { error: delErr } = await supabase.from('courses').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    if (delErr) throw delErr;
    console.log('Cleared existing courses.');

    for (let i = 0; i < coursesData.length; i++) {
      const course = coursesData[i];
      const { modules, ...courseBody } = course;
      
      const { data: insertedCourse, error: courseErr } = await supabase
        .from('courses')
        .insert([courseBody])
        .select()
        .single();
        
      if (courseErr) {
        console.error(`Error inserting course ${courseBody.title}:`, courseErr.message);
        continue;
      }

      const modulesToInsert = modules.map((m, idx) => ({
        course_id: insertedCourse.id,
        module_title: m.title,
        description: m.description,
        video_id: m.video_id,
        duration: m.duration,
        "order": idx + 1
      }));

      const { error: modErr } = await supabase.from('modules').insert(modulesToInsert);
      if (modErr) {
        console.error(`Error inserting modules for ${courseBody.title}:`, modErr.message);
      } else {
        console.log(`Successfully seeded ${i+1}/50: ${courseBody.title}`);
      }
    }
    
    console.log('--- SEED COMPLETE ---');
    process.exit(0);
  } catch (err) {
    console.error('CRITICAL SEEDING ERROR:', err.message);
    process.exit(1);
  }
}

seed();
`;

fs.writeFileSync('strict_seeder_final.js', seederCode);
console.log('strict_seeder_final.js created');
