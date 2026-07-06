import mongoose from 'mongoose';
import dotenv from 'dotenv';
import LearningPath from './models/LearningPath.js';

dotenv.config();

const coursesData = [
  {
    category: "Web Development",
    courses: [
      { 
        title: "HTML Basics", 
        level: "Beginner", 
        description: "Master the structure of the web with Semantic HTML5.",
        modules: [
          { title: "Introduction to HTML", description: "Understanding tags, elements, and document structure.", duration: 15 },
          { title: "HTML Forms & Input", description: "Creating interactive forms and data collection.", duration: 25 },
          { title: "Semantic HTML5", description: "Improving SEO and accessibility with meaningful tags.", duration: 20 },
          { title: "Media & Tables", description: "Working with images, videos, and tabular data.", duration: 18 }
        ]
      },
      { 
        title: "CSS Fundamentals", 
        level: "Beginner", 
        description: "Learn to style websites with modern CSS techniques.",
        modules: [
          { title: "Selectors & Specificity", description: "How to target elements effectively.", duration: 20 },
          { title: "The Box Model", description: "Understanding margins, borders, padding, and content.", duration: 15 },
          { title: "Flexbox Mastery", description: "Building responsive layouts with Flexbox.", duration: 30 },
          { title: "CSS Grid Essentials", description: "Two-dimensional layouts made easy.", duration: 25 }
        ]
      },
      { title: "JavaScript Essentials", level: "Beginner", description: "The core programming language of the web." },
      { title: "Responsive Web Design", level: "Intermediate", description: "Build websites that work on any device." },
      { title: "Git & GitHub Basics", level: "Beginner", description: "Version control for modern developers." },
      { title: "Bootstrap Basics", level: "Beginner", description: "Fast-track UI development with Bootstrap." },
      { title: "Tailwind CSS", level: "Intermediate", description: "Utility-first CSS for rapid styling." },
      { title: "DOM Manipulation", level: "Intermediate", description: "Make your websites interactive with JS." },
      { title: "Web Accessibility Basics", level: "Intermediate", description: "Building inclusive web experiences for all." },
      { title: "Web Performance Optimization", level: "Advanced", description: "Speed up your web applications." }
    ]
  },
  {
    category: "Frontend Development",
    courses: [
      { title: "React Basics", level: "Beginner", description: "Introduction to component-based UI development." },
      { title: "React Hooks", level: "Intermediate", description: "Functional components and state management." },
      { title: "Advanced React", level: "Advanced", description: "Patterns, performance, and advanced state." },
      { title: "Redux Fundamentals", level: "Intermediate", description: "Global state management for complex apps." },
      { title: "Next.js Basics", level: "Intermediate", description: "The React framework for production." },
      { title: "TypeScript for Beginners", level: "Intermediate", description: "Add type safety to your JavaScript." },
      { title: "UI/UX Design Basics", level: "Beginner", description: "Design principles for developers." },
      { title: "Figma for Developers", level: "Beginner", description: "Translating designs into code." },
      { title: "Animation in Web (CSS + JS)", level: "Intermediate", description: "Bringing websites to life with motion." },
      { title: "Frontend Project Building", level: "Advanced", description: "Build a full-scale frontend application." }
    ]
  },
  {
    category: "Backend Development",
    courses: [
      { title: "Node.js Basics", level: "Beginner", description: "JavaScript on the server side." },
      { title: "Express.js Fundamentals", level: "Beginner", description: "Fast, unopinionated web framework for Node." },
      { title: "REST API Development", level: "Intermediate", description: "Building scalable and standard APIs." },
      { title: "MongoDB Basics", level: "Beginner", description: "NoSQL database for modern applications." },
      { title: "SQL for Developers", level: "Beginner", description: "Mastering relational databases." },
      { title: "Authentication (JWT)", level: "Intermediate", description: "Secure your apps with JSON Web Tokens." },
      { title: "Backend Architecture Basics", level: "Advanced", description: "Structuring large-scale server apps." },
      { title: "File Upload Systems", level: "Intermediate", description: "Handling cloud and local storage." },
      { title: "API Security Basics", level: "Advanced", description: "Protecting your backend from attacks." },
      { title: "Microservices Introduction", level: "Advanced", description: "Breaking down the monolith." }
    ]
  },
  {
    category: "Data Science & AI",
    courses: [
      { title: "Python Basics", level: "Beginner", description: "The number one language for Data Science." },
      { title: "Data Analysis with Python", level: "Intermediate", description: "Extracting insights from data." },
      { title: "NumPy & Pandas", level: "Intermediate", description: "The essential data stack." },
      { title: "Data Visualization", level: "Intermediate", description: "Storytelling with data (Matplotlib/Seaborn)." },
      { title: "Statistics for Data Science", level: "Intermediate", description: "Math behind the algorithms." },
      { title: "Machine Learning Basics", level: "Intermediate", description: "Teaching computers to learn from data." },
      { title: "Deep Learning Intro", level: "Advanced", description: "Neural networks and complex AI." },
      { title: "NLP Basics", level: "Advanced", description: "Processing human language." },
      { title: "Computer Vision Basics", level: "Advanced", description: "Teaching computers to see." },
      { title: "AI Project Building", level: "Advanced", description: "Deploying AI models in real apps." }
    ]
  },
  {
    category: "Programming & DSA",
    courses: [
      { title: "C Programming Basics", level: "Beginner", description: "The foundation of computer science." },
      { title: "Java Programming", level: "Beginner", description: "Enterprise-grade object-oriented language." },
      { title: "Python Programming", level: "Beginner", description: "General purpose programming with Python." },
      { title: "Data Structures Basics", level: "Intermediate", description: "Organizing data for efficiency." },
      { title: "Algorithms Basics", level: "Intermediate", description: "Solving problems step by step." },
      { title: "Problem Solving Techniques", level: "Intermediate", description: "Thinking like a programmer." },
      { title: "Recursion & Backtracking", level: "Advanced", description: "Mastering complex logic flow." },
      { title: "Dynamic Programming", level: "Advanced", description: "Optimizing recursive solutions." },
      { title: "Competitive Programming Intro", level: "Advanced", description: "Winning coding competitions." },
      { title: "System Design Basics", level: "Advanced", description: "Designing scalable distributed systems." }
    ]
  }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('--- FINAL 50 COURSES SEEDER ---');
    
    await LearningPath.deleteMany({});
    console.log('🗑️ Purged old courses');

    const allPaths = [];
    let count = 1;

    for (const group of coursesData) {
      for (const c of group.courses) {
        const modules = c.modules || [
          { title: `${c.title} Introduction`, description: `Fundamental concepts of ${c.title}.`, duration: 20 },
          { title: `${c.title} Implementation`, description: `Practical application of ${c.title}.`, duration: 30 },
          { title: `${c.title} Advanced Patterns`, description: `Mastering complex scenarios in ${c.title}.`, duration: 35 },
          { title: `${c.title} Project Case Study`, description: `Building a real-world project with ${c.title}.`, duration: 40 }
        ];

        // Enrich modules with placeholders for now as per "dont insert the video now"
        const diffMap = { "Beginner": "Easy", "Intermediate": "Medium", "Advanced": "Hard" };
        const assignmentDifficulty = diffMap[c.level || "Beginner"] || "Easy";

        const enrichedModules = modules.map((m, idx) => ({
          ...m,
          order: idx + 1,
          videoId: "", 
          videoPending: true,
          lessons: [
            { 
              title: `${m.title} - Session 1`, 
              duration: m.duration, 
              videoId: "", 
              videoPending: true,
              order: 1,
              description: m.description 
            }
          ],
          assignments: [
            { 
              title: `${c.title} Assignment ${idx + 1}`, 
              problemStatement: `Implement what you learned in ${m.title}.`, 
              difficulty: assignmentDifficulty
            }
          ]
        }));

        allPaths.push({
          title: c.title,
          targetRole: `${c.title} Specialist`,
          category: group.category,
          difficulty: c.level || "Beginner",
          description: c.description || `Master ${c.title} with our world-class professional curriculum.`,
          image: `https://images.unsplash.com/photo-${1500000000000 + count}?q=80&w=400&auto=format&fit=crop`,
          modules: enrichedModules,
          totalDuration: enrichedModules.reduce((acc, m) => acc + m.duration, 0)
        });
        count++;
      }
    }

    for (const p of allPaths) {
      try {
        await new LearningPath(p).save();
      } catch (err) {
        console.error(`❌ Failed to save course: ${p.title}`);
        console.error(err.message);
      }
    }
    console.log(`✅ Finished seeding process.`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
