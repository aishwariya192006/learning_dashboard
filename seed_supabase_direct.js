import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
);

const categories = [
  "Web Development", "Frontend Development", "Backend Development", "Data Science & AI", "Programming & DSA",
  "Business & Management", "Finance & Accounting", "Design & Creativity", "Marketing", "Communication & Soft Skills", "Health & Lifestyle"
];

const coursesList = [
  // Tech
  "HTML Basics", "CSS Fundamentals", "JavaScript Essentials", "Responsive Web Design", "Git & GitHub Basics", "Bootstrap Basics", "Tailwind CSS", "DOM Manipulation", "Web Accessibility Basics", "Web Performance Optimization",
  "React Basics", "React Hooks", "Advanced React", "Redux Fundamentals", "Next.js Basics", "TypeScript for Beginners", "UI/UX Design Basics", "Figma for Developers", "Animation in Web (CSS + JS)", "Frontend Project Building",
  "Node.js Basics", "Express.js Fundamentals", "REST API Development", "MongoDB Basics", "SQL for Developers", "Authentication (JWT)", "Backend Architecture Basics", "File Upload Systems", "API Security Basics", "Microservices Introduction",
  "Python Basics", "Data Analysis with Python", "NumPy & Pandas", "Data Visualization", "Statistics for Data Science", "Machine Learning Basics", "Deep Learning Intro", "NLP Basics", "Computer Vision Basics", "AI Project Building",
  "C Programming Basics", "Java Programming", "Python Programming", "Data Structures Basics", "Algorithms Basics", "Problem Solving Techniques", "Recursion & Backtracking", "Dynamic Programming", "Competitive Programming Intro", "System Design Basics",
  // Multi-Domain
  "Strategic Management", "Product Management 101", "Entrepreneurship Essentials", "Leadership & Team Building", "Project Management Professional", "Operations Management", "Supply Chain Logistics",
  "Personal Finance Foundations", "Accounting for Non-Accountants", "Investment Banking Intro", "Stock Market Mastery", "Financial Analysis with Excel", "Cryptoeconomics Basics", "Corporate Finance",
  "Graphic Design Principles", "UI/UX Design Fundamentals", "Digital Illustration", "Motion Graphics with AE", "Photography Basics", "Interior Design Intro", "Logo Design Mastery",
  "Digital Marketing Strategy", "Social Media Management", "Content Marketing Essentials", "SEO & SEM Fundamentals", "Email Marketing Automation", "Branding & Identity", "Growth Hacking Basics",
  "Effective Public Speaking", "Corporate Communication", "Emotional Intelligence", "Negotiation & Persuasion", "Time Management Pro", "Critical Thinking", "Workplace Etiquette",
  "Nutrition & Dietetics", "Mental Health & Mindfulness", "Yoga for Beginners", "High-Intensity Interval Training", "Stress Management", "Culinary Arts Basics", "Sustainable Living"
];

const courseThumbnails = {
  // Web & Frontend
  "HTML Basics": "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800",
  "CSS Fundamentals": "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&q=80&w=800",
  "JavaScript Essentials": "https://images.unsplash.com/photo-1581276879432-15e50529f34b?auto=format&fit=crop&q=80&w=800",
  "Responsive Web Design": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  "React Basics": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
  "TypeScript for Beginners": "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800",
  "Git & GitHub Basics": "https://images.unsplash.com/photo-1618401471353-b98aadebc25a?auto=format&fit=crop&q=80&w=800",
  
  // Backend & SQL
  "Node.js Basics": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
  "SQL for Developers": "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=800",
  "MongoDB Basics": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
  
  // Data Science & AI
  "Python Basics": "https://images.unsplash.com/photo-1526374961173-61ce260172e9?auto=format&fit=crop&q=80&w=800",
  "Machine Learning Basics": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  "Data Visualization": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  "Deep Learning Intro": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  
  // Business
  "Strategic Management": "https://images.unsplash.com/photo-1507679729935-962f3a825eb3?auto=format&fit=crop&q=80&w=800",
  "Entrepreneurship Essentials": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
  "Leadership & Team Building": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
  "Project Management Professional": "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
  "Product Management 101": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
  
  // Finance
  "Personal Finance Foundations": "https://images.unsplash.com/photo-1554224155-1adb33a4a55c?auto=format&fit=crop&q=80&w=800",
  "Accounting for Non-Accountants": "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=800",
  "Investment Banking Intro": "https://images.unsplash.com/photo-1611974714023-5f284e365021?auto=format&fit=crop&q=80&w=800",
  "Stock Market Mastery": "https://images.unsplash.com/photo-1611974714023-5f284e365021?auto=format&fit=crop&q=80&w=800",
  
  // Design
  "Graphic Design Principles": "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
  "UI/UX Design Fundamentals": "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800",
  "Digital Illustration": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
  "Photography Basics": "https://images.unsplash.com/photo-1452784444945-3f422708fe5e?auto=format&fit=crop&q=80&w=800",
  "Logo Design Mastery": "https://images.unsplash.com/photo-1572044162444-ad60f128bde2?auto=format&fit=crop&q=80&w=800",
  
  // Marketing
  "Digital Marketing Strategy": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  "Social Media Management": "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
  "SEO & SEM Fundamentals": "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&q=80&w=800",
  "Branding & Identity": "https://images.unsplash.com/photo-1635339001026-619ec0060934?auto=format&fit=crop&q=80&w=800",
  
  // Soft Skills & Communication
  "Effective Public Speaking": "https://images.unsplash.com/photo-1475721027187-4024733924f7?auto=format&fit=crop&q=80&w=800",
  "Corporate Communication": "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800",
  "Emotional Intelligence": "https://images.unsplash.com/photo-1518101645466-7795885ff8f8?auto=format&fit=crop&q=80&w=800",
  "Negotiation & Persuasion": "https://images.unsplash.com/photo-1573497620053-ea5310f94a17?auto=format&fit=crop&q=80&w=800",
  "Time Management Pro": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
  
  // Lifestyle
  "Nutrition & Dietetics": "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=800",
  "Mental Health & Mindfulness": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
  "Yoga for Beginners": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
  "High-Intensity Interval Training": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
  "Stress Management": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
  "Culinary Arts Basics": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800",
  "Sustainable Living": "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800"
};

const categoryFallbacks = {
  "Web Development": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
  "Frontend Development": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
  "Backend Development": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
  "Data Science & AI": "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800",
  "Programming & DSA": "https://images.unsplash.com/photo-1515879218367-8466d910auj7?auto=format&fit=crop&q=80&w=800",
  "Business & Management": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  "Finance & Accounting": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800",
  "Design & Creativity": "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&q=80&w=800",
  "Marketing": "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=800",
  "Communication & Soft Skills": "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800",
  "Health & Lifestyle": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800"
};

const SPECIFIC_MODULES = {
  "HTML Basics": [
    { title: "Introduction to HTML", videoId: "kUMe1fh40No", duration: 15 },
    { title: "HTML Tags & Structure", videoId: "3JluqTojuME", duration: 25 },
    { title: "Links & Images", videoId: "_G7N1aYpTpw", duration: 18 },
    { title: "Forms & Tables", videoId: "88P4irW9u2k", duration: 22 }
  ]
};

let coursesData = [];
coursesList.forEach((title, index) => {
  let category;
  if (index < 50) {
    category = categories[Math.floor(index / 10)];
  } else {
    const newCatIndex = 5 + Math.floor((index - 50) / 7);
    category = categories[newCatIndex] || categories[categories.length - 1];
  }
  
  let level = "Beginner";
  if (index % 3 === 1) level = "Intermediate";
  if (index % 3 === 2) level = "Advanced";

  const modules = [];
  let totalDuration = 0;
  
  // Standard modules
  const genericTopics = ["Fundamentals", "Core Principles", "Deep Dive", "Professional Projects"];
  for (let m = 0; m < 4; m++) {
    const vId = "pQN-pnXPaVg"; // Placeholder, can be randomized from valid list
    const duration = 15 + Math.floor(Math.random() * 10);
    modules.push({ title: `${title}: ${genericTopics[m]}`, description: `Mastering ${genericTopics[m]} in the context of ${title}.`, video_id: vId, duration });
    totalDuration += duration;
  }

  coursesData.push({
    title,
    description: `A comprehensive journey into ${title}. Gain professional expertise in ${category} with interactive modules.`,
    category,
    level,
    total_duration: totalDuration * 60,
    thumbnail: courseThumbnails[title] || categoryFallbacks[category],
    modules
  });
});

async function seed() {
  console.log('--- RE-SEEDING ALL 90+ COURSES WITH PERFECT IMAGERY ---');
  try {
    await supabase.from('courses').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    
    for (const course of coursesData) {
      const { modules, ...body } = course;
      const { data: inserted, error: cErr } = await supabase.from('courses').insert([body]).select().single();
      if (cErr) continue;
      
      const mods = modules.map((m, idx) => ({ ...m, course_id: inserted.id, order: idx + 1, module_title: m.title }));
      await supabase.from('modules').insert(mods);
    }
    console.log('--- PLATFORM OPTIMIZATION COMPLETE ---');
    process.exit(0);
  } catch (err) { console.error(err); process.exit(1); }
}

seed();
