import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Target, Search, CheckCircle, AlertCircle, ArrowRight, Loader2, BarChart3, Shield, BookOpen } from 'lucide-react';
import { Chart as ChartJS, RadialLinearScale, ArcElement, Tooltip, Legend } from 'chart.js';
import { PolarArea } from 'react-chartjs-2';
import { motion, AnimatePresence } from 'framer-motion';

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

const roles = [
  'Software Developer', 
  'Data Scientist', 
  'AI Engineer', 
  'Fullstack Developer', 
  'Backend Engineer', 
  'Frontend Architect', 
  'Cloud Solution Architect', 
  'DevOps Specialist', 
  'Cyber Security Professional', 
  'Mobile App Developer', 
  'UI/UX Designer', 
  'Blockchain Developer'
];

const roleSkillsMap = {
  'Software Developer': ['HTML Basics', 'CSS Fundamentals', 'JavaScript Essentials', 'Git & GitHub Basics'],
  'Data Scientist': ['Python Basics', 'Data Analysis with Python', 'NumPy & Pandas', 'Statistics for Data Science'],
  'AI Engineer': ['Python Basics', 'Machine Learning Basics', 'Deep Learning Intro', 'NLP Basics'],
  'Fullstack Developer': ['React Basics', 'Node.js Basics', 'MongoDB Basics', 'SQL for Developers'],
  'Backend Engineer': ['Node.js Basics', 'Express.js Fundamentals', 'REST API Development', 'SQL for Developers'],
  'Frontend Architect': ['React Basics', 'Advanced React', 'TypeScript for Beginners', 'UI/UX Design Basics'],
  'UI/UX Designer': ['UI/UX Design Basics', 'Figma for Developers', 'Animation in Web (CSS + JS)', 'CSS Fundamentals'],
  'Cloud Solution Architect': ['Backend Architecture Basics', 'API Security Basics', 'Microservices Introduction', 'Authentication (JWT)'],
  'DevOps Specialist': ['Git & GitHub Basics', 'Backend Architecture Basics', 'API Security Basics', 'Node.js Basics'],
  'Cyber Security Professional': ['API Security Basics', 'Authentication (JWT)', 'REST API Development', 'Backend Architecture Basics'],
  'Mobile App Developer': ['React Basics', 'TypeScript for Beginners', 'UI/UX Design Basics', 'Animation in Web (CSS + JS)'],
  'Blockchain Developer': ['SQL for Developers', 'Authentication (JWT)', 'Backend Architecture Basics', 'REST API Development']
};

const SkillGap = () => {
  const { user } = useAuth();
  const [targetRole, setTargetRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!targetRole) return;
    
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      // Fetch profile from local backend
      const res = await fetch('http://localhost:5000/api/users/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to fetch profile');
      const profile = await res.json();

      const userSkills = profile.skills || [];
      const requiredSkills = roleSkillsMap[targetRole] || [];
      const missingSkills = requiredSkills.filter(s => !userSkills.includes(s));
      
      // Fetch recommended courses
      const coursesRes = await fetch('http://localhost:5000/api/courses');
      if (!coursesRes.ok) throw new Error('Failed to fetch courses');
      const allCourses = await coursesRes.json();
      
      const recommendedPaths = allCourses
        .filter(c => missingSkills.includes(c.title))
        .map(c => ({ ...c, id: c._id }));

      setAnalysisResult({
        targetRole,
        requiredSkills,
        missingSkills,
        recommendedPaths: recommendedPaths || []
      });
    } catch (error) {
      console.error('Error analyzing skill gap', error);
      alert('Failed to analyze skill gap: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const getChartData = () => {
    if (!analysisResult) return null;
    const total = analysisResult.requiredSkills.length || 1;
    const missing = analysisResult.missingSkills.length;
    const have = total - missing;
    
    return {
      labels: ['Skills Mastery', 'Skill Gaps'],
      datasets: [
        {
          data: [have, missing],
          backgroundColor: ['#6366f1', '#e2e8f0'],
          borderColor: ['#4f46e5', '#cbd5e1'],
          borderWidth: 1,
        },
      ],
    };
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto space-y-10 py-10 px-6"
    >
      <header className="space-y-2">
        <div className="flex items-center gap-3 text-primary mb-2">
          <Target size={20} className="fill-current opacity-20" />
          <span className="text-xs font-bold uppercase tracking-[0.2em]">Competency Assessment</span>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white font-heading tracking-tight">
          Professional Skill Analysis
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed max-w-2xl">
          Evaluate your current expertise against industry standards for executive and specialist roles.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-8">
          <div className="pro-card p-10 bg-white dark:bg-slate-900 border-none shadow-xl shadow-slate-200/50 dark:shadow-none">
            <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                 <Shield size={24} />
               </div>
               <h2 className="text-xl font-bold text-slate-900 dark:text-white font-heading">Target Role</h2>
            </div>
            
            <form onSubmit={handleAnalyze} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Proposed Objective</label>
                <div className="relative">
                  <select
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all appearance-none outline-none"
                    required
                  >
                    <option value="" disabled>Select target career path</option>
                    {roles.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ArrowRight size={14} className="rotate-90" />
                  </div>
                </div>
              </div>
              
              <button
                type="submit"
                disabled={!targetRole || loading}
                className="w-full flex items-center justify-center gap-3 px-8 py-5 font-bold text-white bg-primary rounded-2xl hover:opacity-95 disabled:bg-slate-200 dark:disabled:bg-slate-800 transition-all shadow-lg shadow-primary/20 active:scale-[0.98]"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Calculating Path...</>
                ) : (
                  <><Search className="w-5 h-5" /> Execute Analysis</>
                )}
              </button>
            </form>

            <div className="mt-10 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-[2rem] border border-slate-100 dark:border-slate-800">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-3 flex items-center gap-2">
                <BarChart3 size={14} className="text-primary" /> Methodology
              </h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                Our algorithm compares your verified skills against industry cohorts to identify critical competency gaps.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {analysisResult ? (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-8"
              >
                <div className="pro-card p-10 bg-white dark:bg-slate-900 border-none shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col md:flex-row gap-12 items-center transition-all">
                  <div className="w-full md:w-1/2 h-72 flex justify-center py-4">
                    <PolarArea 
                      data={getChartData()} 
                      options={{ 
                        scales: { r: { grid: { display: false }, ticks: { display: false } } },
                        plugins: { 
                          legend: { 
                            position: 'bottom', 
                            labels: { 
                              color: '#64748b',
                              usePointStyle: true,
                              padding: 20,
                              font: { weight: 'bold', size: 12 }
                            } 
                          } 
                        } 
                      }} 
                    />
                  </div>
                  <div className="w-full md:w-1/2 space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Path Analysis</h3>
                      <p className="text-sm font-bold text-primary flex items-center gap-2 mt-1">
                        Targeting: {analysisResult.targetRole}
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mastered Competencies</p>
                        <div className="flex flex-wrap gap-2">
                          {analysisResult.requiredSkills.filter(s => !analysisResult.missingSkills.includes(s)).length > 0 ? (
                            analysisResult.requiredSkills.filter(s => !analysisResult.missingSkills.includes(s)).map(skill => (
                               <span key={skill} className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 rounded-lg text-xs font-bold border border-emerald-100 dark:border-emerald-900/50 flex items-center gap-1.5">
                                 <CheckCircle size={12} /> {skill}
                               </span>
                            ))
                          ) : (
                            <span className="text-sm text-slate-400 italic">No direct matches identified</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Identified Discrepancies</p>
                        <div className="flex flex-wrap gap-2">
                          {analysisResult.missingSkills.map(skill => (
                            <span key={skill} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pro-card p-10 bg-white dark:bg-slate-900 border-none shadow-xl shadow-slate-200/50 dark:shadow-none">
                  <header className="mb-10">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-heading">Personalized Curriculum</h3>
                    <p className="text-slate-500 font-medium text-sm mt-1">Curated tracks to bridge identified skill gaps.</p>
                  </header>
                  
                  {analysisResult.recommendedPaths && analysisResult.recommendedPaths.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4">
                      {analysisResult.recommendedPaths.map(path => (
                        <Link 
                          key={path.id}
                          to={`/paths/${path.id}`} 
                          className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800/30 rounded-[2rem] border border-slate-100 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-all hover:shadow-lg group"
                        >
                          <div className="flex items-center gap-6">
                            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                              <BookOpen size={24} />
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-900 dark:text-white text-lg leading-tight transition-colors">{path.title}</h4>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1.5">{path.category} • Certified Pathway</p>
                            </div>
                          </div>
                          <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:text-primary transition-all shadow-sm border border-slate-100 dark:border-slate-800">
                            <ArrowRight size={20} />
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="p-12 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-[2.5rem] bg-slate-50/50 dark:bg-slate-900/30">
                      <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/30 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-500">
                        <CheckCircle size={40} />
                      </div>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2 font-heading">Competency Confirmed</h4>
                      <p className="text-slate-500 font-medium max-w-sm mx-auto">You currently possess all standard requirements for this professional role.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-[3rem] bg-slate-50/50 dark:bg-slate-900/10 transition-all">
                <div className="w-24 h-24 bg-white dark:bg-slate-900 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-sm border border-slate-100 dark:border-slate-800">
                   <Target className="w-10 h-10 text-slate-200" />
                </div>
                <h3 className="text-2xl font-bold text-slate-400 dark:text-slate-600 mb-4 font-heading">Awaiting Objectives</h3>
                <p className="text-slate-400 dark:text-slate-500 max-w-sm font-medium leading-relaxed">
                  Initiate a target career analysis to generate your personalized infrastructure roadmap.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default SkillGap;
