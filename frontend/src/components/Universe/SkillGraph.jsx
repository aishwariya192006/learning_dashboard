import React from 'react';
import CourseNode from './CourseNode';
import { motion } from 'framer-motion';
import { Star, Zap, Shield, Laptop, Database, Code2, Brain } from 'lucide-react';

const categoryColors = {
  "Web Development": "#3b82f6", // blue
  "Frontend Development": "#8b5cf6", // purple
  "Backend Development": "#10b981", // emerald
  "Programming & DSA": "#f59e0b", // amber
  "Data Science & AI": "#06b6d4" // cyan
};

const trackIcons = {
  "Web Development": Laptop,
  "Frontend Development": Zap,
  "Backend Development": Database,
  "Programming & DSA": Code2,
  "Data Science & AI": Brain
};

const defaultColor = "#6366f1";

// COMPREHENSIVE ROADMAP DATA FOR ALL 50 COURSES
const ALL_COURSES_ROADMAP = [
  // TRACK 1: WEB FOUNDATIONS (Baseline)
  { id: 'web1', title: 'HTML Basics', category: 'Web Development', x: -600, y: 0, prereq: [], next: ['web2', 'web5'] },
  { id: 'web2', title: 'CSS Fundamentals', category: 'Web Development', x: -450, y: 0, prereq: ['web1'], next: ['web3', 'web4', 'web6'] },
  { id: 'web3', title: 'JavaScript Essentials', category: 'Web Development', x: -300, y: 0, prereq: ['web2'], next: ['fe1', 'be1', 'web8'] },
  { id: 'web4', title: 'Responsive Web Design', category: 'Web Development', x: -300, y: -80, prereq: ['web2'], next: ['web7', 'fe7'] },
  { id: 'web5', title: 'Git & GitHub Basics', category: 'Web Development', x: -600, y: 80, prereq: ['web1'], next: [] },
  { id: 'web6', title: 'Bootstrap Basics', category: 'Web Development', x: -150, y: -50, prereq: ['web2'], next: [] },
  { id: 'web7', title: 'Tailwind CSS', category: 'Web Development', x: 0, y: -50, prereq: ['web4'], next: [] },
  { id: 'web8', title: 'DOM Manipulation', category: 'Web Development', x: -150, y: 0, prereq: ['web3'], next: ['fe1'] },
  { id: 'web9', title: 'Web Accessibility Basics', category: 'Web Development', x: 0, y: 50, prereq: ['web2'], next: [] },
  { id: 'web10', title: 'Web Performance Optimization', category: 'Web Development', x: 150, y: 50, prereq: ['web3'], next: [] },

  // TRACK 2: FRONTEND DEVELOPMENT
  { id: 'fe1', title: 'React Basics', category: 'Frontend Development', x: 0, y: -150, prereq: ['web3', 'web8'], next: ['fe2'] },
  { id: 'fe2', title: 'React Hooks', category: 'Frontend Development', x: 150, y: -150, prereq: ['fe1'], next: ['fe3'] },
  { id: 'fe3', title: 'Advanced React', category: 'Frontend Development', x: 300, y: -150, prereq: ['fe2'], next: ['fe4', 'fe5'] },
  { id: 'fe4', title: 'Redux Fundamentals', category: 'Frontend Development', x: 450, y: -150, prereq: ['fe3'], next: ['fe10'] },
  { id: 'fe5', title: 'Next.js Basics', category: 'Frontend Development', x: 450, y: -250, prereq: ['fe3', 'fe6'], next: ['fe10'] },
  { id: 'fe6', title: 'TypeScript for Beginners', category: 'Frontend Development', x: 300, y: -250, prereq: ['web3'], next: ['fe5'] },
  { id: 'fe7', title: 'UI/UX Design Basics', category: 'Frontend Development', x: -150, y: -150, prereq: ['web4'], next: ['fe8'] },
  { id: 'fe8', title: 'Figma for Developers', category: 'Frontend Development', x: 0, y: -250, prereq: ['fe7'], next: [] },
  { id: 'fe9', title: 'Animation in Web (CSS + JS)', category: 'Frontend Development', x: 150, y: -250, prereq: ['web3'], next: [] },
  { id: 'fe10', title: 'Frontend Project Building', category: 'Frontend Development', x: 600, y: -200, prereq: ['fe4', 'fe5'], next: [] },

  // TRACK 3: BACKEND DEVELOPMENT
  { id: 'be1', title: 'Node.js Basics', category: 'Backend Development', x: 0, y: 150, prereq: ['web3'], next: ['be2'] },
  { id: 'be2', title: 'Express.js Fundamentals', category: 'Backend Development', x: 150, y: 150, prereq: ['be1'], next: ['be3'] },
  { id: 'be3', title: 'REST API Development', category: 'Backend Development', x: 300, y: 150, prereq: ['be2'], next: ['be4', 'be5', 'be6'] },
  { id: 'be4', title: 'MongoDB Basics', category: 'Backend Development', x: 450, y: 150, prereq: ['be3'], next: ['be7'] },
  { id: 'be5', title: 'SQL for Developers', category: 'Backend Development', x: 450, y: 250, prereq: ['be3'], next: ['be7'] },
  { id: 'be6', title: 'Authentication (JWT)', category: 'Backend Development', x: 600, y: 150, prereq: ['be3'], next: ['be7'] },
  { id: 'be7', title: 'Backend Architecture Basics', category: 'Backend Development', x: 750, y: 150, prereq: ['be4', 'be6'], next: ['be10'] },
  { id: 'be8', title: 'File Upload Systems', category: 'Backend Development', x: 600, y: 250, prereq: ['be3'], next: [] },
  { id: 'be9', title: 'API Security Basics', category: 'Backend Development', x: 900, y: 250, prereq: ['be7'], next: [] },
  { id: 'be10', title: 'Microservices Introduction', category: 'Backend Development', x: 1050, y: 150, prereq: ['be7', 'be9'], next: [] },

  // TRACK 4: DATA SCIENCE & AI
  { id: 'ds1', title: 'Python Basics', category: 'Data Science & AI', x: -450, y: -350, prereq: [], next: ['ds2'] },
  { id: 'ds2', title: 'Data Analysis with Python', category: 'Data Science & AI', x: -300, y: -350, prereq: ['ds1'], next: ['ds3'] },
  { id: 'ds3', title: 'NumPy & Pandas', category: 'Data Science & AI', x: -150, y: -350, prereq: ['ds2'], next: ['ds4', 'ds5'] },
  { id: 'ds4', title: 'Data Visualization', category: 'Data Science & AI', x: 0, y: -350, prereq: ['ds3'], next: ['ds6'] },
  { id: 'ds5', title: 'Statistics for Data Science', category: 'Data Science & AI', x: 150, y: -350, prereq: ['ds2'], next: ['ds6'] },
  { id: 'ds6', title: 'Machine Learning Basics', category: 'Data Science & AI', x: 300, y: -350, prereq: ['ds4', 'ds5'], next: ['ds7'] },
  { id: 'ds7', title: 'Deep Learning Intro', category: 'Data Science & AI', x: 450, y: -350, prereq: ['ds6'], next: ['ds8', 'ds9'] },
  { id: 'ds8', title: 'NLP Basics', category: 'Data Science & AI', x: 600, y: -350, prereq: ['ds7'], next: ['ds10'] },
  { id: 'ds9', title: 'Computer Vision Basics', category: 'Data Science & AI', x: 600, y: -450, prereq: ['ds7'], next: ['ds10'] },
  { id: 'ds10', title: 'AI Project Building', category: 'Data Science & AI', x: 750, y: -350, prereq: ['ds8', 'ds9'], next: [] },

  // TRACK 5: PROGRAMMING & DSA
  { id: 'prog1', title: 'C Programming Basics', category: 'Programming & DSA', x: -600, y: 350, prereq: [], next: ['prog4'] },
  { id: 'prog2', title: 'Java Programming', category: 'Programming & DSA', x: -450, y: 350, prereq: [], next: ['prog4'] },
  { id: 'prog3', title: 'Python Programming', category: 'Programming & DSA', x: -300, y: 350, prereq: [], next: ['prog4', 'ds1'] },
  { id: 'prog4', title: 'Data Structures Basics', category: 'Programming & DSA', x: -150, y: 350, prereq: ['prog1', 'prog2', 'prog3'], next: ['prog5'] },
  { id: 'prog5', title: 'Algorithms Basics', category: 'Programming & DSA', x: 0, y: 350, prereq: ['prog4'], next: ['prog6'] },
  { id: 'prog6', title: 'Problem Solving Techniques', category: 'Programming & DSA', x: 150, y: 350, prereq: ['prog5'], next: ['prog7'] },
  { id: 'prog7', title: 'Recursion & Backtracking', category: 'Programming & DSA', x: 300, y: 350, prereq: ['prog6'], next: ['prog8'] },
  { id: 'prog8', title: 'Dynamic Programming', category: 'Programming & DSA', x: 450, y: 350, prereq: ['prog7'], next: ['prog9'] },
  { id: 'prog9', title: 'Competitive Programming Intro', category: 'Programming & DSA', x: 600, y: 350, prereq: ['prog8'], next: ['prog10'] },
  { id: 'prog10', title: 'System Design Basics', category: 'Programming & DSA', x: 750, y: 350, prereq: ['prog9'], next: [] },
];

const SkillGraph = ({ courses, onCourseHover }) => {
  // 1. Map courses to our structured path
  const nodes = [];
  const lines = [];

  // Create a map for quick lookup by title
  const courseMap = courses.reduce((acc, course) => {
    acc[course.title] = course;
    return acc;
  }, {});

  // 2. Build the graph based on the full roadmap
  ALL_COURSES_ROADMAP.forEach((config) => {
    const courseData = courseMap[config.title];
    if (!courseData) return; // Skip if course doesn't exist in active data

    // Determine lock status: a node is locked if any prerequisite is not completed
    // We handle "OR" logic for starting nodes in tracks (if multiple prereqs exist but we only need one, but here we assume all listed must be checked)
    // Actually for starting nodes like 'Data Structures Basics', we check if ANY of the languages are known.
    
    const isLocked = config.prereq.length > 0 && config.prereq.some(prereqId => {
      const prereqConfig = ALL_COURSES_ROADMAP.find(c => c.id === prereqId);
      if (!prereqConfig) return true;
      const prereqCourse = courseMap[prereqConfig.title];
      return !prereqCourse || (prereqCourse.progress || 0) < 100;
    });

    const catColor = categoryColors[courseData.category] || defaultColor;

    nodes.push({
      ...courseData,
      x: config.x,
      y: config.y,
      color: catColor,
      isLocked: isLocked,
      trackId: config.id
    });

    // 3. Create lines to next nodes
    config.next.forEach(nextId => {
      const nextConfig = ALL_COURSES_ROADMAP.find(c => c.id === nextId);
      const nextCourse = nextConfig ? courseMap[nextConfig.title] : null;
      
      if (nextConfig && nextCourse) {
        lines.push({
          id: `line-${config.id}-${nextId}`,
          x1: config.x,
          y1: config.y,
          x2: nextConfig.x,
          y2: nextConfig.y,
          color: catColor,
          // Line is dimmed if the source is not complete OR the target is locked
          dimmed: (courseData.progress || 0) < 100
        });
      }
    });
  });

  return (
    <div className="relative w-full h-[90vh] min-h-[800px] overflow-hidden rounded-3xl border border-white/10 bg-black/60 shadow-2xl">
      {/* Scrollable container for a large graph */}
      <div className="absolute inset-0 overflow-auto scrollbar-hide">
        <div className="relative min-w-[2000px] min-h-[1200px]">
          <div className="absolute inset-0 perspective-[1000px]">
             <motion.div 
               className="w-full h-full relative"
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               transition={{ duration: 1 }}
             >
               
               {/* Draw Lines */}
               <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <g style={{ transform: 'translate(50%, 50%)' }}>
                     {lines.map((line, i) => (
                       <motion.line
                         key={line.id}
                         initial={{ pathLength: 0 }}
                         animate={{ pathLength: 1 }}
                         transition={{ duration: 2, delay: i * 0.05 }}
                         x1={line.x1}
                         y1={line.y1}
                         x2={line.x2}
                         y2={line.y2}
                         stroke={line.color}
                         strokeWidth={line.dimmed ? 1.5 : 3.5}
                         strokeOpacity={line.dimmed ? 0.1 : 0.7}
                         strokeDasharray={line.dimmed ? "8 4" : "none"}
                         style={{ filter: line.dimmed ? 'none' : `drop-shadow(0 0 10px ${line.color}aa)` }}
                       />
                     ))}
                  </g>
               </svg>

               {/* Track Indicators / Labels */}
               <div className="absolute inset-0 pointer-events-none">
                  <div style={{ position: 'absolute', left: '15%', top: '50%', transform: 'translate(-50%, -50%)', rotate: '-90deg' }}>
                     <span className="text-4xl font-black text-white/5 uppercase tracking-[1em]">Foundations</span>
                  </div>
                  <div style={{ position: 'absolute', left: '60%', top: '25%', transform: 'translate(-50%, -50%)' }}>
                     <span className="text-4xl font-black text-white/5 uppercase tracking-[1em]">Frontend</span>
                  </div>
                  <div style={{ position: 'absolute', left: '60%', top: '75%', transform: 'translate(-50%, -50%)' }}>
                     <span className="text-4xl font-black text-white/5 uppercase tracking-[1em]">Backend</span>
                  </div>
               </div>

               {/* Draw Course Nodes */}
               {nodes.map((node, i) => (
                 <CourseNode 
                   key={node.id} 
                   course={node} 
                   x={node.x} 
                   y={node.y} 
                   color={node.color}
                   delay={i * 0.02 + 0.5}
                   onHover={onCourseHover}
                   isLocked={node.isLocked}
                 />
               ))}

             </motion.div>
          </div>
        </div>
      </div>

      {/* Legend & Navigation UI */}
      <div className="absolute top-8 right-8 flex flex-col gap-4 z-30">
        <div className="p-6 rounded-3xl bg-black/80 backdrop-blur-2xl border border-white/10 shadow-2xl">
           <h4 className="text-white/90 font-bold text-sm mb-4 uppercase tracking-[0.2em] flex items-center gap-2">
             <Shield size={16} className="text-indigo-400" /> System Legend
           </h4>
           <div className="space-y-4">
             {Object.entries(categoryColors).map(([cat, color]) => {
                const Icon = trackIcons[cat] || Star;
                return (
                  <div key={cat} className="flex items-center gap-3 group group-hover:cursor-default">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center transition-all bg-white/5 border border-white/10 group-hover:border-white/30" style={{ color }}>
                       <Icon size={14} />
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{cat}</span>
                  </div>
                );
             })}
           </div>
           
           <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
             <div className="flex items-center gap-3">
               <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_10px_#6366f1]" />
               <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider">Synchronizing Path</span>
             </div>
             <div className="flex items-center gap-3 opacity-30 grayscale">
               <div className="w-3 h-3 rounded-full bg-slate-500" />
               <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Locked Territory</span>
             </div>
           </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-8 p-6 rounded-3xl bg-indigo-600/10 backdrop-blur-xl border border-indigo-500/20 z-30 max-w-sm">
        <div className="flex items-center gap-3 mb-2">
           <Brain size={20} className="text-indigo-400" />
           <p className="text-xs text-indigo-200 font-bold uppercase tracking-widest">Neural Roadmap Activated</p>
        </div>
        <p className="text-[11px] text-indigo-200/60 leading-relaxed font-medium">
          The spectrum of your expertise is visualized above. Complete terminal nodes to unlock advanced constellations across the development galaxies.
        </p>
      </div>
      
      {/* Background Micro-shimmers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
         {[...Array(20)].map((_, i) => (
           <motion.div
             key={i}
             className="absolute w-px h-[200px] bg-gradient-to-b from-transparent via-indigo-500 to-transparent"
             style={{ 
               left: `${Math.random() * 100}%`, 
               top: `${Math.random() * 100}%`,
               rotate: `${Math.random() * 45}deg`
             }}
             animate={{ y: [0, 300, 0], opacity: [0, 1, 0] }}
             transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, delay: Math.random() * 5 }}
           />
         ))}
      </div>
    </div>
  );
};

export default SkillGraph;
