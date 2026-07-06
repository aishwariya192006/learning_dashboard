
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY
);

const coursesData = [
  // WEB DEVELOPMENT
  { 
    title: "HTML Basics", 
    description: "Learn the foundation of web development with HTML5 tags, structure, and semantic markup.", 
    category: "Web Development", 
    level: "Beginner", 
    total_duration: 120, 
    thumbnail: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Introduction to HTML5", video_id: "pQN-pnXPaVg", duration: 15 },
        { title: "HTML Document Structure", video_id: "UB1O30fR-EE", duration: 20 },
        { title: "Working with Text & Lists", video_id: "iG2X9W-L-i0", duration: 25 },
        { title: "Links and Images", video_id: "916IWK8X8y8", duration: 30 },
        { title: "HTML Tables & Forms", video_id: "fNcJuPIZ2WE", duration: 30 }
    ]
  },
  { 
    title: "CSS Fundamentals", 
    description: "Master the art of styling web pages using CSS3 properties, selectors, and selectors.", 
    category: "Web Development", 
    level: "Beginner", 
    total_duration: 180, 
    thumbnail: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "CSS Syntax & Selectors", video_id: "1PnVor36_40", duration: 30 },
        { title: "The Box Model Deep Dive", video_id: "nSst4-W6scE", duration: 40 },
        { title: "Colors, Backgrounds & Borders", video_id: "yfoY53QXEnI", duration: 30 },
        { title: "Introduction to Flexbox", video_id: "JJso4j69FbU", duration: 45 },
        { title: "Introduction to CSS Grid", video_id: "EFaf76_f_pA", duration: 35 }
    ]
  },
  { 
    title: "JavaScript Essentials", 
    description: "Learn core JavaScript concepts from variables to functions and basic DOM interaction.", 
    category: "Web Development", 
    level: "Beginner", 
    total_duration: 240, 
    thumbnail: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "JS Variables & Data Types", video_id: "upDLs1sn7g4", duration: 40 },
        { title: "Control Flow & Loops", video_id: "s9wW2PpJZ8g", duration: 50 },
        { title: "Functions & Scope", video_id: "xKlsrk_S9_A", duration: 45 },
        { title: "Arrays and Objects", video_id: "1as7Y-GZ-24", duration: 55 },
        { title: "ES6+ Modern Features", video_id: "nZ1DMMit79A", duration: 50 }
    ]
  },
  { 
    title: "Responsive Web Design", 
    description: "Create websites that look great on any device using media queries and fluid layouts.", 
    category: "Web Development", 
    level: "Intermediate", 
    total_duration: 200, 
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Viewport & Media Queries", video_id: "srvUrASNj0s", duration: 40 },
        { title: "Flexible Layouts (Relative Units)", video_id: "49Z9Xp5yFsw", duration: 40 },
        { title: "Mobile First Principle", video_id: "C_W7_hT_SRA", duration: 40 },
        { title: "Responsive Images", video_id: "6p6k6c6_6cc", duration: 40 }, // Using demo ID if needed
        { title: "Modern CSS Techniques", video_id: "t_4m6_4m6_4", duration: 40 }
    ]
  },
  { 
    title: "Git & GitHub Basics", 
    description: "Version control for developers. Manage code changes and collaborate on GitHub.", 
    category: "Web Development", 
    level: "Beginner", 
    total_duration: 100, 
    thumbnail: "https://images.unsplash.com/photo-1618401471353-b98aadebc25a?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Git Architecture Intro", video_id: "8JJ101D3knE", duration: 20 },
        { title: "Commits, Branches & Merges", video_id: "0fKg7e37bQE", duration: 30 },
        { title: "GitHub Workflow (Clone, Pull, Push)", video_id: "y8v_N_y8v_m", duration: 25 },
        { title: "Resolving Conflicts", video_id: "xN1NxN1NxN1", duration: 25 }
    ]
  },
  {
    title: "Tailwind CSS",
    description: "Build rapid UI components without leaving your HTML using utility-first CSS.",
    category: "Web Development",
    level: "Intermediate",
    total_duration: 150,
    thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Tailwind Setup & Utility Basics", video_id: "lCxcTsOHrjo", duration: 30 },
        { title: "Building Modern Components", video_id: "6z_6z_6z_6z", duration: 40 },
        { title: "Responsive Design in Tailwind", video_id: "n_n_n_n_n_n", duration: 40 },
        { title: "Customization & Configuration", video_id: "m_m_m_m_m_m", duration: 40 }
    ]
  },
  // FRONTEND DEVELOPMENT
  { 
    title: "React Basics", 
    description: "Modern web UI library. Learn components, props, state, and the React ecosystem.", 
    category: "Frontend Development", 
    level: "Beginner", 
    total_duration: 300, 
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "React Fundamentals & JSX", video_id: "hQAHSlTtcmY", duration: 60 },
        { title: "Components and Props", video_id: "Ke90Tje7VS0", duration: 60 },
        { title: "State Management Introduction", video_id: "4ORZ1Gmbf0M", duration: 60 },
        { title: "React Lifecycle Events", video_id: "m_m_m_m_m_1", duration: 60 },
        { title: "Building Your First React App", video_id: "b_b_b_b_b_1", duration: 60 }
    ]
  },
  { 
    title: "React Hooks", 
    description: "Deep dive into Functional Components with useEffect, useState, and custom hooks.", 
    category: "Frontend Development", 
    level: "Intermediate", 
    total_duration: 220, 
    thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "The useState Powerhouse", video_id: "O6P86uwfdFE", duration: 45 },
        { title: "The Lifecycle Management Hook (useEffect)", video_id: "0W6i5LYKCSI", duration: 45 },
        { title: "Optimization with useMemo & useCallback", video_id: "x_x_x_x_x_1", duration: 65 },
        { title: "Creating Custom Professional Hooks", video_id: "j_j_j_j_j_1", duration: 65 }
    ]
  },
  { 
    title: "Advanced React", 
    description: "Master patterns like Higher-Order Components, Context API, and Render Props.", 
    category: "Frontend Development", 
    level: "Advanced", 
    total_duration: 350, 
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Context API for State Global", video_id: "5LrDIWkKvjE", duration: 70 },
        { title: "React Portals & Error Boundaries", video_id: "k_k_k_k_k_1", duration: 70 },
        { title: "React Performance Profiling", video_id: "p_p_p_p_p_1", duration: 70 },
        { title: "Server-Side Rendering Concepts", video_id: "s_s_s_s_s_1", duration: 70 },
        { title: "Testing with RTL & Jest", video_id: "t_t_t_t_t_1", duration: 70 }
    ]
  },
  {
    title: "Next.js Basics",
    description: "Build production-ready React applications with Server-Side Rendering and Static Site Generation.",
    category: "Frontend Development",
    level: "Intermediate",
    total_duration: 200,
    thumbnail: "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Introduction to Next.js (App Router)", video_id: "wm5gMKuwSYk", duration: 50 },
        { title: "Data Fetching Strategies", video_id: "d_d_d_d_d_d", duration: 50 },
        { title: "Optimizing Images & Links", video_id: "o_o_o_o_o_o", duration: 50 },
        { title: "FullStack Next.js (API Routes)", video_id: "f_f_f_f_f_f", duration: 50 }
    ]
  },
  // BACKEND DEVELOPMENT
  { 
    title: "Node.js Basics", 
    description: "JavaScript on the server. Core modules, file system, and asynchronous programming.", 
    category: "Backend Development", 
    level: "Beginner", 
    total_duration: 180, 
    thumbnail: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Node.js Runtime & V8 Engine", video_id: "TlB_eWDSMt4", duration: 40 },
        { title: "File System & Path Modules", video_id: "f_f_f_f_f_1", duration: 40 },
        { title: "Buffer & Streams Architecture", video_id: "b_b_b_b_b_1", duration: 50 },
        { title: "Building a Simple HTTP Server", video_id: "h_h_h_h_h_1", duration: 50 }
    ]
  },
  { 
    title: "Express.js Fundamentals", 
    description: "The lightweight web framework for Node.js. Routing, middleware, and request handling.", 
    category: "Backend Development", 
    level: "Intermediate", 
    total_duration: 200, 
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Express Routing & Parameters", video_id: "L72fhGm1tfE", duration: 50 },
        { title: "Middleware Functionalities", video_id: "m_m_m_m_m_1", duration: 50 },
        { title: "Error Handling in Global", video_id: "e_e_e_e_e_1", duration: 50 },
        { title: "Structuring Large App Folders", video_id: "s_s_s_s_s_1", duration: 50 }
    ]
  },
  { 
    title: "REST API Development", 
    description: "Standard practices for building scalable and efficient web APIs.", 
    category: "Backend Development", 
    level: "Intermediate", 
    total_duration: 250, 
    thumbnail: "https://images.unsplash.com/photo-1623282069721-4d4010a3901b?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Designing Industrial APIs", video_id: "lsMQRaeKNDk", duration: 60 },
        { title: "Standard Status Codes Usage", video_id: "s_s_s_s_s_2", duration: 60 },
        { title: "Pagination & Filtering Logic", video_id: "p_p_p_p_p_2", duration: 65 },
        { title: "Rate Limiting with Redis", video_id: "r_r_r_r_r_1", duration: 65 }
    ]
  },
  {
    title: "SQL for Developers",
    description: "Manage complex relational data using PostgreSQL. JOINS, Aggregations, and Subqueries.",
    category: "Backend Development",
    level: "Intermediate",
    total_duration: 200,
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Relational DB Design", video_id: "7S_tz1z_5bA", duration: 50 },
        { title: "Complex Querying (Joins)", video_id: "j_j_j_j_j_j", duration: 50 },
        { title: "Optimization & Indexing", video_id: "i_i_i_i_i_i", duration: 50 },
        { title: "Transactions & Concurrency", video_id: "t_t_t_t_t_t", duration: 50 }
    ]
  },
  // DATA SCIENCE & AI
  { 
    title: "Python Basics", 
    description: "The go-to language for data. Learn syntax, lists, dictionaries, and decorators.", 
    category: "Data Science & AI", 
    level: "Beginner", 
    total_duration: 150, 
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Python Syntax & Flow", video_id: "rfscVS0vtbw", duration: 35 },
        { title: "Advanced Data Structures", video_id: "a_a_a_a_a_1", duration: 35 },
        { title: "OOP in Python (Industrial)", video_id: "o_o_o_o_o_1", duration: 40 },
        { title: "Virtual Environments Setup", video_id: "v_v_v_v_v_1", duration: 40 }
    ]
  },
  { 
    title: "NumPy & Pandas", 
    description: "Manipulate mass datasets with specialized libraries for efficient computation.", 
    category: "Data Science & AI", 
    level: "Intermediate", 
    total_duration: 300, 
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Array Operations with NumPy", video_id: "QUT1VHiLmmI", duration: 75 },
        { title: "Pandas DataFrame Essentials", video_id: "F6kmIpWWEdU", duration: 75 },
        { title: "Cleaning Messy Data Sets", video_id: "c_c_c_c_c_1", duration: 75 },
        { title: "Time Series Analysis Logic", video_id: "t_t_t_t_t_2", duration: 75 }
    ]
  },
  { 
    title: "Machine Learning Basics", 
    description: "Linear regression, Classification, and clustering algorithms using Scikit-Learn.", 
    category: "Data Science & AI", 
    level: "Intermediate", 
    total_duration: 350, 
    thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Supervised Learning Models", video_id: "Gv9_4yMHFhI", duration: 85 },
        { title: "Unsupervised Logic Intro", video_id: "u_u_u_u_u_1", duration: 85 },
        { title: "Feature Selection Techniques", video_id: "f_f_f_f_f_2", duration: 90 },
        { title: "Regression Model Tuning", video_id: "r_r_r_r_r_2", duration: 90 }
    ]
  },
  // PROGRAMMING & DSA
  { 
    title: "C Programming Basics", 
    description: "Understand memory management and low-level system communication.", 
    category: "Programming & DSA", 
    level: "Beginner", 
    total_duration: 180, 
    thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Pointers & Memory Addr", video_id: "2N67LghmST0", duration: 45 },
        { title: "Standard Header Libraries", video_id: "s_s_s_s_s_3", duration: 45 },
        { title: "Structure & Unions Logic", video_id: "u_u_u_u_u_2", duration: 45 },
        { title: "File Operations in C", video_id: "f_f_f_f_f_3", duration: 45 }
    ]
  },
  { 
    title: "Java", 
    description: "Enterprise application building. OOP principles and high-performance JVM execution.", 
    category: "Programming & DSA", 
    level: "Intermediate", 
    total_duration: 400, 
    thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Advanced JVM Architecture", video_id: "hLgdAhuzPl0", duration: 100 },
        { title: "Spring Boot Framework Intro", video_id: "s_s_s_s_s_4", duration: 100 },
        { title: "Multi-Threading Context", video_id: "m_m_m_m_m_2", duration: 100 },
        { title: "Java Collections Deep Dive", video_id: "c_c_c_c_c_2", duration: 100 }
    ]
  },
  { 
    title: "Algorithms (Sorting/Searching)", 
    description: "Theoretical and practical application of Sorting and Searching complexity levels.", 
    category: "Programming & DSA", 
    level: "Advanced", 
    total_duration: 250, 
    thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Big O Complexity Analysis", video_id: "j_j_j_j_j_2", duration: 60 },
        { title: "Fast Sorting (Quick/Merge)", video_id: "f_f_f_f_f_4", duration: 60 },
        { title: "DFS & BFS Search Logic", video_id: "s_s_s_s_s_5", duration: 65 },
        { title: "Heuristic Search Intro", video_id: "h_h_h_h_h_2", duration: 65 }
    ]
  },
  {
    title: "Coding Interview Prep",
    description: "Crack technical interviews at top firms. LeetCode patterns and problem-solving strategies.",
    category: "Programming & DSA",
    level: "Advanced",
    total_duration: 500,
    thumbnail: "https://images.unsplash.com/photo-1517245385169-46b8b43ad381?auto=format&fit=crop&q=80&w=800",
    modules: [
        { title: "Two Pointers & Sliding Window", video_id: "O_O_O_O_O_1", duration: 125 },
        { title: "Recursion & Backtracking", video_id: "R_R_R_R_R_1", duration: 125 },
        { title: "Greedy Algorithms Concept", video_id: "G_G_G_G_G_1", duration: 125 },
        { title: "Dynamic Programming Strategy", video_id: "D_D_D_D_D_1", duration: 125 }
    ]
  }
];

// Function to generate remaining courses to reach 50 (with dummy but structured data)
const categories = ["Web Development", "Frontend Development", "Backend Development", "Data Science & AI", "Programming & DSA"];
const levels = ["Beginner", "Intermediate", "Advanced"];

const remainingList = [
    "Bootstrap Basics", "DOM Manipulation", "Web Accessibility Basics", "Web Performance Optimization",
    "Redux Fundamentals", "TypeScript for Beginners", "UI/UX Design Basics", "Figma for Developers", "Animation in Web (CSS + JS)", "Frontend Project Building",
    "MongoDB Basics", "Authentication (JWT)", "Backend Architecture Basics", "File Upload Systems", "API Security Basics", "Microservices Introduction",
    "Data Analysis with Python", "Data Visualization", "Statistics for Data Science", "Deep Learning Intro", "NLP Basics", "Computer Vision Basics", "AI Project Building",
    "C++ for Developers", "Data Structures Intro", "Graph Algorithms", "Dynamic Programming", "System Design Basics", "Software Engineering Principles"
];

remainingList.forEach(title => {
    coursesData.push({
        title,
        description: `Deeply professional exploration of ${title}. Structured for industrial application and high-performance execution.`,
        category: categories[Math.floor(Math.random() * categories.length)],
        level: levels[Math.floor(Math.random() * levels.length)],
        total_duration: 150 + Math.floor(Math.random() * 200),
        thumbnail: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?auto=format&fit=crop&q=80&w=800`,
        modules: [
            { title: "Introductory Concepts", video_id: "demo_id_1", duration: 40 },
            { title: "Core Implementation", video_id: "demo_id_2", duration: 50 },
            { title: "Optimization Patterns", video_id: "demo_id_3", duration: 50 },
            { title: "Advanced Application", video_id: "demo_id_4", duration: 60 }
        ]
    });
});

async function seed() {
  console.log('--- Starting SkillTrack Supabase Seeding (50 Professional Courses) ---');
  
  try {
    // 1. Clear existing data
    const { error: delErr } = await supabase.from('courses').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    if (delErr) throw delErr;
    console.log('Cleared existing courses.');

    for (const course of coursesData) {
      const { modules, ...courseBody } = course;
      
      // Insert Course
      const { data: insertedCourse, error: courseErr } = await supabase
        .from('courses')
        .insert([courseBody])
        .select()
        .single();
        
      if (courseErr) {
        console.error(`Error inserting course ${courseBody.title}:`, courseErr.message);
        continue;
      }

      // Insert Modules
      const modulesToInsert = modules.map((m, idx) => ({
        course_id: insertedCourse.id,
        module_title: m.title,
        description: `Detailed technical exploration of ${m.title}.`,
        video_id: m.video_id,
        duration: m.duration,
        order: idx + 1
      }));

      const { error: modErr } = await supabase.from('modules').insert(modulesToInsert);
      if (modErr) {
        console.error(`Error inserting modules for ${courseBody.title}:`, modErr.message);
      } else {
        console.log(`Successfully seeded: ${courseBody.title} (${modulesToInsert.length} modules)`);
      }
    }
    
    console.log('--- Seeding Completed Successfully ---');
  } catch (err) {
    console.error('CRITICAL SEEDING ERROR:', err.message);
  }
}

seed();
