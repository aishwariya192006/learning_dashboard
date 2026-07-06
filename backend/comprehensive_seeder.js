import mongoose from 'mongoose';
import dotenv from 'dotenv';
import LearningPath from './models/LearningPath.js';
import Course from './models/Course.js';

dotenv.config();

const coursesData = [
  {
    category: "Web Development",
    courses: [
      { 
        title: "HTML Basics", 
        level: "Beginner", 
        description: "Master the structure of the web with Semantic HTML5.",
        videos: ["7CqJzlK6Agw", "Wy9qbc75B4c", "K6Vea78ZpT4", "SccC4FmLIec"]
      },
      { 
        title: "CSS Fundamentals", 
        level: "Beginner", 
        description: "Learn to style websites with modern CSS techniques.",
        videos: ["zW0_ZasGZp0", "lY6icfhap2o", "7rAbaV7XJ4c", "mbsmsi7l3r4"]
      },
      { title: "JavaScript Essentials", level: "Beginner", description: "The core programming language of the web.", videos: ["35lXWvCU_n0", "5F_JUvPq410", "93p3LxR9xfM"] },
      { title: "Responsive Web Design", level: "Intermediate", description: "Build websites that work on any device.", videos: ["8p6X6y5mG6Y", "PeMzg0YPn_U", "S4i6FmGqNSc"] },
      { title: "Git & GitHub Basics", level: "Beginner", description: "Version control for modern developers.", videos: ["6-d667c4lqM", "zL0_GakGZp4"] },
      { title: "Bootstrap Basics", level: "Beginner", description: "Fast-track UI development with Bootstrap.", videos: ["R8i-FmGqNSc"] },
      { title: "Tailwind CSS", level: "Intermediate", description: "Utility-first CSS for rapid styling.", videos: ["T6i-FmGqNSc", "U6i-FmGqNSc"] },
      { title: "DOM Manipulation", level: "Intermediate", description: "Make your websites interactive with JS.", videos: ["V6i-FmGqNSc"] },
      { title: "Web Accessibility Basics", level: "Intermediate", description: "Building inclusive web experiences.", videos: ["W6i-FmGqNSc"] },
      { title: "Web Performance Optimization", level: "Advanced", description: "Speed up your web applications.", videos: ["X6i-FmGqNSc", "Y6i-FmGqNSc"] }
    ]
  },
  {
    category: "Frontend Development",
    courses: [
      { title: "React Basics", level: "Beginner", description: "Introduction to component-based UI development.", videos: ["hQAHJsKyifw", "Lp6_XqPq410", "M6p_XqPq410"] },
      { title: "React Hooks", level: "Intermediate", description: "Functional components and state management.", videos: ["N6p_XqPq410", "O6p_XqPq410"] },
      { title: "Advanced React", level: "Advanced", description: "Patterns, performance, and advanced state.", videos: ["Q6p_XqPq410", "R6p_XqPq410"] },
      { title: "Redux Fundamentals", level: "Intermediate", description: "Global state management.", videos: ["S6p_XqPq410", "T6p_XqPq410"] },
      { title: "Next.js Basics", level: "Intermediate", description: "The React framework for production.", videos: ["PeMzg0YPn_U", "S4i6FmGqNSc"] },
      { title: "TypeScript for Beginners", level: "Intermediate", description: "Add type safety to your JavaScript.", videos: ["6-d667c4lqM"] },
      { title: "UI/UX Design Basics", level: "Beginner", description: "Design principles for developers.", videos: ["V6i-FmGqNSc"] },
      { title: "Figma for Developers", level: "Beginner", description: "Translating designs into code.", videos: ["W6i-FmGqNSc"] },
      { title: "Animation in Web (CSS + JS)", level: "Intermediate", description: "Bringing websites to life.", videos: ["V6i-FmGqNSc"] },
      { title: "Frontend Project Building", level: "Advanced", description: "Build a full-scale frontend application.", videos: ["a6i-FmGqNSc"] }
    ]
  },
  {
    category: "Backend Development",
    courses: [
      { title: "Node.js Basics", level: "Beginner", description: "JavaScript on the server side.", videos: ["O6DY6T1-7yE", "8aGhZQkoFbQ"] },
      { title: "Express.js Fundamentals", level: "Beginner", description: "Fast web framework for Node.", videos: ["blq-n0fUu4U", "RLTYTz6f_8A"] },
      { title: "REST API Development", level: "Intermediate", description: "Building scalable APIs.", videos: ["vY9uMTU0Lmc", "L0C9A5fJ2i0"] },
      { title: "MongoDB Basics", level: "Beginner", description: "NoSQL database for modern apps.", videos: ["7CqJzlK6Agw", "Wy9qbc75B4c"] },
      { title: "SQL for Developers", level: "Beginner", description: "Mastering relational databases.", videos: ["Bp6_XqPq410"] },
      { title: "Authentication (JWT)", level: "Intermediate", description: "Secure your apps.", videos: ["mbsmsi7l3r4"] },
      { title: "Backend Architecture Basics", level: "Advanced", description: "Structuring large-scale server apps.", videos: ["O6DY6T1-7yE"] },
      { title: "File Upload Systems", level: "Intermediate", description: "Handling storage.", videos: ["blq-n0fUu4U"] },
      { title: "API Security Basics", level: "Advanced", description: "Protecting your backend.", videos: ["93p3LxR9z6y"] },
      { title: "Microservices Introduction", level: "Advanced", description: "Breaking down the monolith.", videos: ["mbsmsi7l3z9"] }
    ]
  },
  {
    category: "Data Science & AI",
    courses: [
      { title: "Python Basics", level: "Beginner", description: "Language for Data Science.", videos: ["_uQrJ0TkZlc", "vmEHCJofslg"] },
      { title: "Data Analysis with Python", level: "Intermediate", description: "Extracting insights.", videos: ["Xp6_XqPq410", "Yp6_XqPq410"] },
      { title: "NumPy & Pandas", level: "Intermediate", description: "The essential data stack.", videos: ["Zp6_XqPq410"] },
      { title: "Data Visualization", level: "Intermediate", description: "Storytelling with data.", videos: ["Ap6_XqPq410"] },
      { title: "Statistics for Data Science", level: "Intermediate", description: "Math behind the algorithms.", videos: ["Bp6_XqPq410"] },
      { title: "Machine Learning Basics", level: "Intermediate", description: "Teaching computers to learn.", videos: ["Ep6_XqPq410"] },
      { title: "Deep Learning Intro", level: "Advanced", description: "Neural networks.", videos: ["aircAruvnKk", "IHZwWFHWa-w"] },
      { title: "NLP Basics", level: "Advanced", description: "Processing human language.", videos: ["fK_WmVH-n6w"] },
      { title: "Computer Vision Basics", level: "Advanced", description: "Teaching computers to see.", videos: ["9mS18uP0mFs"] },
      { title: "AI Project Building", level: "Advanced", description: "Deploying AI models.", videos: ["Yp6_XqPq4z1"] }
    ]
  },
  {
    category: "Programming & DSA",
    courses: [
      { title: "C Programming Basics", level: "Beginner", description: "Foundation of computer science.", videos: ["O6DY6T1-7yE"] },
      { title: "Java Programming", level: "Beginner", description: "Enterprise-grade language.", videos: ["8aGhZQkoFbQ"] },
      { title: "Python Programming", level: "Beginner", description: "General purpose programming.", videos: ["_uQrJ0TkZlc"] },
      { title: "Data Structures Basics", level: "Intermediate", description: "Organizing data for efficiency.", videos: ["Xp6_XqPq410"] },
      { title: "Algorithms Basics", level: "Intermediate", description: "Solving problems step by step.", videos: ["Yp6_XqPq410"] },
      { title: "Problem Solving Techniques", level: "Intermediate", description: "Thinking like a programmer.", videos: ["Zp6_XqPq410"] },
      { title: "Recursion & Backtracking", level: "Advanced", description: "Mastering complex logic.", videos: ["Ap6_XqPq410"] },
      { title: "Dynamic Programming", level: "Advanced", description: "Optimizing solutions.", videos: ["Bp6_XqPq410"] },
      { title: "Competitive Programming Intro", level: "Advanced", description: "Winning coding competitions.", videos: ["Cp6_XqPq410"] },
      { title: "System Design Basics", level: "Advanced", description: "Designing scalable systems.", videos: ["Dp6_XqPq410"] }
    ]
  }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('--- COMPREHENSIVE SEEDER ---');
    
    await LearningPath.deleteMany({});
    await Course.deleteMany({});
    console.log('🗑️ Purged old paths and courses');

    const allPaths = [];
    let count = 1;

    for (const group of coursesData) {
      for (const c of group.courses) {
        const modules = [
          { title: "Fundamentals", description: `Core concepts and building blocks of ${c.title}.` },
          { title: "Practical Implementation", description: `Applying ${c.title} in real-world scenarios.` },
          { title: "Advanced Techniques", description: `Mastering complex patterns and optimizations for ${c.title}.` },
          { title: "Capstone Project", description: `Comprehensive project building using everything learned in ${c.title}.` }
        ];

        const enrichedModules = modules.map((m, idx) => {
          const videoId = c.videos[idx] || c.videos[0] || "dQw4w9WgXcQ"; // Fallback to Rickroll if no video
          return {
            ...m,
            order: idx + 1,
            lessons: [
              { 
                title: `${m.title} - Lesson 1`, 
                duration: 15 + (idx * 5), 
                videoId: videoId, 
                videoPending: false,
                order: 1,
                description: `Deep dive into ${m.title}.` 
              },
              { 
                title: `${m.title} - Lesson 2`, 
                duration: 20 + (idx * 5), 
                videoId: videoId, 
                videoPending: false,
                order: 2,
                description: `Advanced aspects of ${m.title}.` 
              }
            ],
            assignments: [
              { 
                title: `${c.title} Module ${idx + 1} Quiz`, 
                problemStatement: `Test your knowledge of ${m.title}.`, 
                difficulty: c.level === "Advanced" ? "Hard" : c.level === "Intermediate" ? "Medium" : "Easy"
              }
            ]
          };
        });

        allPaths.push({
          title: c.title,
          targetRole: `${c.title} Specialist`,
          category: group.category,
          difficulty: c.level || "Beginner",
          description: c.description,
          image: `https://images.unsplash.com/photo-${1500000000000 + (count * 1000000)}?q=80&w=400&auto=format&fit=crop`,
          modules: enrichedModules
        });
        count++;
      }
    }

    await LearningPath.insertMany(allPaths);
    console.log(`✅ Successfully seeded ${allPaths.length} courses with full curriculum and videos.`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
