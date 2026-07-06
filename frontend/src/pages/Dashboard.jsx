import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSearch } from '../context/SearchContext';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Award, Target, Flame, ChevronRight, Shield } from 'lucide-react';

import { supabase } from '../supabaseClient';
import SpaceBackground from '../components/Universe/SpaceBackground';
import SkillGraph from '../components/Universe/SkillGraph';
import StatCard from '../components/StatCard';

const Dashboard = () => {
  const { user } = useAuth();
  const { searchTerm } = useSearch();
  const [profile, setProfile] = useState(null);
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([
    { name: "Complete 1 Module", done: true, xp: 100 },
    { name: "Watch 30 mins video", done: false, xp: 50 },
    { name: "Self-assessment quiz", done: false, xp: 150 }
  ]);
  const [skillLevels, setSkillLevels] = useState({});
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const [lastCourse, setLastCourse] = useState(null);
  const [progressStats, setProgressStats] = useState({ total_completed: 0, daily_goal: 0 });
  const [loading, setLoading] = useState(true);
  const [hoveredCourse, setHoveredCourse] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (user) {
          const [{ data: profileData }, { data: coursesData }] = await Promise.all([
            supabase.from('profiles').select('*').eq('id', user.id).single(),
            supabase.from('courses').select('*')
          ]);
          
          if (profileData) {
             profileData.enrolledPaths = profileData.enrolled_courses || [];
          }

          setProfile(profileData || { xp: 1200, level: 5, streak_count: 3 });

          // Map Courses with Progress from profileData
          const enrolledPaths = profileData?.enrolledPaths || [];
          
          const mappedCourses = coursesData.map(course => {
            const enrollment = enrolledPaths.find(p => p.pathId?._id === course._id || p.pathId === course._id);
            const progress = enrollment?.progress || 0;

            return {
              ...course,
              id: course._id, // Map _id to id for components
              progress: Math.min(progress, 100),
              level: course.level || course.difficulty || 'Beginner'
            };
          });

          setCourses(mappedCourses);

          // 2. Skill Meter (Category Progress)
          const categories = [...new Set(mappedCourses.map(c => c.category))];
          const skills = {};
          categories.forEach(cat => {
            const catCourses = mappedCourses.filter(c => c.category === cat);
            const avgProgress = catCourses.reduce((sum, c) => sum + (c.progress || 0), 0) / catCourses.length;
            skills[cat] = Math.round(avgProgress);
          });
          setSkillLevels(skills);

          // 3. Continue Learning (Last accessed)
          const inProgress = mappedCourses
            .filter(c => c.progress > 0 && c.progress < 100)
            .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
          setLastCourse(inProgress[0] || mappedCourses[0]);

          // 4. Smart Recommendations
          const recommended = mappedCourses
            .filter(c => c.progress === 0)
            .filter(c => skills[c.category] > 0)
            .slice(0, 3);
          setRecommendedCourses(recommended.length > 0 ? recommended : mappedCourses.slice(5, 8));

          // Calculate overall progress from enrolled paths
          const totalCompleted = enrolledPaths.reduce((sum, p) => sum + (p.progress === 100 ? 1 : 0), 0);
          const avgProgress = enrolledPaths.length > 0 
            ? enrolledPaths.reduce((sum, p) => sum + (p.progress || 0), 0) / enrolledPaths.length 
            : 0;

          // 5. Dynamic Mission Log (Daily Tasks)
          const totalCompletedModules = enrolledPaths.reduce((sum, p) => sum + (p.completedModules?.length || 0), 0);
          
          setTasks([
            { name: "Complete 1 Module", done: totalCompletedModules > 0, xp: 100 },
            { name: "Reach 50% on any Path", done: enrolledPaths.some(p => p.progress >= 50), xp: 150 },
            { name: "Complete a Full Path", done: totalCompletedModules > 0 && enrolledPaths.some(p => p.progress === 100), xp: 500 }
          ]);

          setProgressStats({
            total_completed: totalCompleted,
            daily_goal: Math.round(avgProgress)
          });
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  if (loading) {
    return (
      <div className="w-full h-[80vh] flex items-center justify-center relative">
        <SpaceBackground />
        <div className="flex flex-col items-center gap-6 relative z-10">
          <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-400 animate-spin" />
          <motion.p 
            animate={{ opacity: [0.4, 1, 0.4] }} 
            transition={{ duration: 2, repeat: Infinity }}
            className="text-indigo-300 font-bold tracking-widest uppercase text-sm"
          >
            Entering Skill Universe...
          </motion.p>
        </div>
      </div>
    );
  }

  const gpa = profile?.gpa || profile?.score || '0.0';

  return (
    <div className="relative w-full max-w-[1600px] mx-auto pb-10 min-h-screen text-white">
      {/* BACKGROUND */}
      <SpaceBackground />

      <div className="relative z-10 flex flex-col gap-8 px-6 pt-6">
        {/* TOP BAR / HEADER INFO */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-4">
           <div className="w-full">
              {user?.role === 'admin' && (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="mb-6 p-4 bg-indigo-500/10 border border-indigo-400/20 rounded-2xl flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                      <Shield size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Administrative Override Active</h4>
                      <p className="text-[10px] text-indigo-300 uppercase tracking-widest font-bold">System Level Access • Instructor Mode</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => window.location.href = '/admin'}
                    className="px-6 py-2 bg-white text-indigo-900 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-50 transition-all"
                  >
                    Manage Infrastructure
                  </button>
                </motion.div>
              )}
              <div className="flex items-center gap-3 mb-2">
                 <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center border border-indigo-400/30">
                    <span className="text-xs font-black text-indigo-300">Lvl {profile?.level || 1}</span>
                 </div>
                 <motion.h1 
                   className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300"
                 >
                   Welcome back, {user?.email?.split('@')[0]}
                 </motion.h1>
              </div>
              <p className="text-indigo-200/60 ml-11">
                You have a <span className="text-amber-400 font-bold">{profile?.streak_count || 0} day streak</span>. Keep the flame alive!
              </p>
           </div>
           
           {/* Global Stats Overlay */}
           <div className="flex flex-wrap gap-4">
              {/* Daily Progress */}
              <div className="glass-light px-6 py-3 flex items-center gap-6">
                 <div>
                    <div className="flex justify-between items-end mb-2">
                       <p className="text-[10px] uppercase text-indigo-300/70 tracking-widest font-bold">Daily Mission</p>
                       <span className="text-[10px] font-bold text-indigo-200">{progressStats.daily_goal}%</span>
                    </div>
                    <div className="w-40 h-1.5 bg-indigo-900/50 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressStats.daily_goal}%` }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      />
                    </div>
                 </div>
              </div>
              
              {/* XP System */}
              <div className="glass-light px-6 py-3 flex items-center gap-4">
                 <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                   <Award size={20} className="text-indigo-300" />
                 </div>
                 <div>
                    <p className="text-[10px] uppercase text-indigo-300/70 tracking-widest font-bold mb-0.5">Rank XP</p>
                    <p className="text-xl font-bold text-white leading-none tracking-tight">{profile?.xp || 0}<span className="text-[10px] text-indigo-400 ml-1">XP</span></p>
                 </div>
              </div>

              {/* Streak */}
              <div className="glass-light px-6 py-3 flex items-center gap-4 border-amber-500/20">
                 <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/20 flex items-center justify-center animate-pulse">
                   <Flame size={20} className="text-amber-400" />
                 </div>
                 <div>
                    <p className="text-[10px] uppercase text-amber-300/70 tracking-widest font-bold mb-0.5">Streak</p>
                    <p className="text-xl font-bold text-amber-100 leading-none">{profile?.streak_count || 0}</p>
                 </div>
              </div>
           </div>
        </div>

        {/* MID SECTION: RECENT & TASKS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Continue Learning */}
          <div className="lg:col-span-2 glass-card p-6 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <PlayCircle size={120} />
             </div>
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden shadow-2xl border border-white/10 shrink-0">
                   <img src={lastCourse?.thumbnail} alt={lastCourse?.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                   <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-[10px] font-bold text-indigo-300 uppercase tracking-widest mb-3 inline-block">
                     Continue Mission
                   </span>
                   <h2 className="text-2xl font-bold text-white mb-2 line-clamp-1">{lastCourse?.title}</h2>
                   <div className="flex items-center gap-4 mb-6">
                      <div className="flex-1 h-2 bg-indigo-900/50 rounded-full overflow-hidden max-w-xs">
                         <div className="h-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.5)]" style={{ width: `${lastCourse?.progress || 0}%` }} />
                      </div>
                      <span className="text-sm font-bold text-indigo-200">{lastCourse?.progress || 0}%</span>
                   </div>
                   <button 
                     onClick={() => window.location.href = `/paths/${lastCourse?.id}`}
                     className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2 group/btn"
                   >
                     Resume Journey <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                   </button>
                </div>
             </div>
          </div>

          {/* Daily Tasks */}
          <div className="glass-card p-6 border-indigo-500/20">
             <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg flex items-center gap-2">
                   <Target size={18} className="text-cyan-400" /> Mission Log
                </h3>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Today</span>
             </div>
             <div className="space-y-4">
                {tasks.map((task, idx) => (
                  <div key={idx} className="flex items-center gap-4 group cursor-pointer">
                     <div className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                       task.done 
                        ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-400' 
                        : 'bg-white/5 border-white/10 text-transparent group-hover:border-indigo-400/50'
                     }`}>
                        <Award size={12} fill={task.done ? "currentColor" : "none"} />
                     </div>
                     <div className="flex-1">
                        <p className={`text-sm font-medium transition-all ${task.done ? 'text-slate-400 line-through' : 'text-slate-200'}`}>
                           {task.name}
                        </p>
                        <p className="text-[10px] text-indigo-400 font-bold">+{task.xp} XP</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* SKILL UNIVERSE SECTION */}
        <div>
           <div className="flex items-center justify-between mb-6 px-1">
              <h2 className="text-xl font-bold flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                 Skill Universe <span className="text-xs font-medium text-slate-500 ml-2 tracking-normal">Interactive Node Map</span>
              </h2>
           </div>
           
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             className="relative"
           >
             {(() => {
               const filtered = courses.filter(c => 
                 c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                 c.category.toLowerCase().includes(searchTerm.toLowerCase())
               );

               return filtered.length > 0 ? (
                  <SkillGraph courses={filtered} onCourseHover={setHoveredCourse} />
               ) : (
                  <div className="w-full h-[60vh] glass-card flex flex-col items-center justify-center">
                     <p className="text-slate-400">No nodes in the universe match "{searchTerm}".</p>
                  </div>
               );
             })()}

             {/* Hover HUD Panel overlaying the graph */}
             <AnimatePresence>
               {hoveredCourse && (
                 <motion.div
                   initial={{ opacity: 0, x: -20, scale: 0.95 }}
                   animate={{ opacity: 1, x: 0, scale: 1 }}
                   exit={{ opacity: 0, x: -20, scale: 0.95 }}
                   transition={{ duration: 0.2 }}
                   className="absolute top-6 left-6 w-80 glass-glow p-5 z-30 pointer-events-none"
                 >
                   <div className="flex items-center gap-2 mb-3">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                      <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">Target Acquired</span>
                   </div>
                   
                   <h3 className="text-lg font-bold text-white mb-2 leading-tight drop-shadow-md">
                     {hoveredCourse.title}
                   </h3>
                   
                   <p className="text-xs text-indigo-200/70 mb-4 line-clamp-2">
                     {hoveredCourse.description}
                   </p>

                   <div className="space-y-3">
                     <div className="flex justify-between items-center text-xs">
                       <span className="text-slate-400">Category</span>
                       <span className="font-semibold text-indigo-300">{hoveredCourse.category}</span>
                     </div>
                     <div className="flex justify-between items-center text-xs">
                       <span className="text-slate-400">Difficulty</span>
                       <span className="font-semibold text-amber-300">{hoveredCourse.level}</span>
                     </div>
                     <div className="flex justify-between items-center text-xs">
                       <span className="text-slate-400">Mission Progress</span>
                       <span className="font-semibold text-cyan-300">{hoveredCourse.progress}%</span>
                     </div>
                     
                     <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                       <div 
                         className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500" 
                         style={{ width: `${hoveredCourse.progress}%` }} 
                       />
                     </div>
                   </div>
                   
                   {hoveredCourse.isLocked && (
                     <div className="mt-4 pt-3 border-t border-red-500/30 text-center">
                        <span className="text-xs font-bold text-red-400">System Locked. Complete prerequisites.</span>
                     </div>
                   )}
                 </motion.div>
               )}
             </AnimatePresence>
           </motion.div>
        </div>

        {/* SKILL MATRIX & RECS */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
           {/* Skill Meter Section */}
           <div className="glass-card p-6 overflow-hidden">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                 <Award size={18} className="text-indigo-400" /> Skill Matrix
              </h3>
              <div className="space-y-6">
                 {Object.entries(skillLevels).slice(0, 5).map(([skill, level], idx) => (
                   <div key={idx}>
                      <div className="flex justify-between text-xs font-bold mb-2">
                         <span className="text-indigo-100">{skill}</span>
                         <span className="text-indigo-400">{level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                         <motion.div 
                           className="h-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.3)]"
                           initial={{ width: 0 }}
                           animate={{ width: `${level}%` }}
                           transition={{ duration: 1.5, delay: idx * 0.1 }}
                         />
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           {/* Recommendations */}
           <div className="xl:col-span-2 glass-card p-6">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                 <Target size={18} className="text-amber-400" /> Recommended Missions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 {recommendedCourses.map((rec, idx) => (
                   <motion.div 
                     key={idx}
                     whileHover={{ scale: 1.02 }}
                     className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col gap-3 hover:bg-white/10 transition-all cursor-pointer"
                     onClick={() => window.location.href = `/paths/${rec.id}`}
                   >
                      <div className="w-full h-24 rounded-xl overflow-hidden mb-1">
                         <img src={rec.thumbnail} alt={rec.title} className="w-full h-full object-cover" />
                      </div>
                      <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{rec.category}</p>
                      <h4 className="text-sm font-bold text-white line-clamp-1">{rec.title}</h4>
                      <div className="flex items-center gap-2 mt-auto">
                         <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-white/50">{rec.level}</span>
                      </div>
                   </motion.div>
                 ))}
              </div>
           </div>
        </div>

        {/* QUICK STATS CLOSET */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={Target} label="Total Nodes" value={`${courses.length} explored`} color="indigo" />
          <StatCard icon={PlayCircle} label="Active Missions" value={`${courses.filter(c => c.progress > 0 && c.progress < 100).length} in progress`} color="cyan" />
          <StatCard icon={Award} label="Conquered" value={`${progressStats.total_completed} completed`} color="emerald" />
          <StatCard icon={Flame} label="Streak Level" value={`Level ${profile?.streak_count || 0}`} color="amber" />
        </div>

        {/* EXPLORE BY FIELD */}
        <div className="mt-4 mb-4">
           <div className="flex items-center justify-between mb-8">
              <div>
                 <h2 className="text-2xl font-bold text-white mb-2">Explore by Field</h2>
                 <p className="text-indigo-200/50 text-sm italic font-medium">Cross-disciplinary mastery for the modern era.</p>
              </div>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              {[
                { name: 'Technology', cat: 'Web Development', icon: 'Zap' },
                { name: 'Business', cat: 'Business & Management', icon: 'Briefcase' },
                { name: 'Finance', cat: 'Finance & Accounting', icon: 'PieChart' },
                { name: 'Design', cat: 'Design & Creativity', icon: 'Paintbrush' },
                { name: 'Marketing', cat: 'Marketing', icon: 'Megaphone' },
                { name: 'Wellness', cat: 'Health & Lifestyle', icon: 'Heart' }
              ].map((field, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass-card group cursor-pointer p-6 flex flex-col items-center text-center border-white/5 hover:border-indigo-500/30 transition-all border"
                  onClick={() => window.location.href = `/courses?cat=${encodeURIComponent(field.cat)}`}
                >
                   <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all mb-4 text-[10px] font-black uppercase">
                      Sync
                   </div>
                   <h3 className="text-sm font-bold text-slate-200 group-hover:text-white mb-1">{field.name}</h3>
                   <span className="text-[10px] text-indigo-300/50 uppercase font-black tracking-widest">Connect</span>
                </motion.div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
