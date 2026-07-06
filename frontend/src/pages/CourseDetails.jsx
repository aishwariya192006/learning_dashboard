import React, { useEffect, useState } from 'react';
import ReactPlayer from 'react-player';
import { useParams, useNavigate, useLocation, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  CheckCircle, Clock, PlayCircle, Loader2, BookOpen, 
  ChevronDown, ChevronRight, X, Code, Terminal, Sparkles,
  Award, BarChart3, Users, Play, Shield
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import AILessonViewer from "../components/AILessonViewer";



const CourseDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isPathRoute = location.pathname.includes('/paths/');

  const [path, setPath] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [enrolledData, setEnrolledData] = useState(null);
const [expandedModules, setExpandedModules] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const urlModuleId = searchParams.get('moduleId');
  const [activeTab, setActiveTab] = useState('lessons');

  // Dynamic relevant images based on course category/title using 100% verified Unsplash IDs
  const getCourseImage = (path) => {
    if (!path) return "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop";
    const cat = (path.category || '').toLowerCase();
    const title = (path.title || '').toLowerCase();
    
    if (cat.includes('frontend') || title.includes('ui') || title.includes('design')) {
      return `https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop`; 
    }
    if (cat.includes('web') || title.includes('react') || title.includes('javascript') || title.includes('html')) {
      return `https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop`; 
    }
    if (cat.includes('backend') || title.includes('system') || cat.includes('security')) {
      return `https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=800&auto=format&fit=crop`; 
    }
    if (cat.includes('data') || cat.includes('ai') || title.includes('machine learning') || title.includes('sql') || title.includes('problem')) {
      return `https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop`; 
    }
    if (title.includes('python') || title.includes('c++') || title.includes('c#') || title.includes('fundamentals')) {
      return `https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop`; 
    }
    return `https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop`; 
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/courses/${id}`);

        if (!res.ok) throw new Error('Course not found');
        const courseData = await res.json();
        
        const mappedPath = {
          ...courseData,
          id: courseData._id
        };
        setPath(mappedPath);

        if (user) {
          const profileRes = await fetch('http://localhost:5000/api/users/profile', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (profileRes.ok) {
            const profile = await profileRes.json();
            const enrolled = profile.enrolledPaths?.find(p => String(p.pathId?._id || p.pathId) === String(id));
            if (enrolled) setEnrolledData(enrolled);
          }
        }
      } catch (error) {
        console.error('Error fetching details', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, user]);

  useEffect(() => {
    if (path) {
      if (urlModuleId) {
        const mod = path.modules?.find(m => m.id === urlModuleId);
        if (mod) setActiveVideo(mod);
      } else {
        setActiveVideo(null);
      }
    }
  }, [urlModuleId, path]);

  const handleEnroll = async () => {
    if (!user) return navigate('/login');
    setEnrolling(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/users/enroll', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ pathId: id })
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Enrollment failed');
      }

      setEnrolledData({ progress: 0, completedModules: [] });
      toast.success('Successfully enrolled in this career track!');
    } catch (error) {
      toast.error(error.message || 'Enrollment failed.');
    } finally {
      setEnrolling(false);
    }
  };

  const handleMarkComplete = async (lessonId) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/users/progress', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ pathId: id, lessonId })
      });

      if (!res.ok) throw new Error('Error updating progress');
      const data = await res.json();
      
      setEnrolledData(prev => ({
        ...prev,
        progress: data.progress,
        completedModules: [...(prev?.completedModules || []), lessonId]
      }));
      toast.success('Lesson completed!');
    } catch (error) {
      toast.error('Error updating progress.');
    }
  };

  if (loading) return (
    <div className="p-10 max-w-6xl mx-auto space-y-10 animate-fade-in">
       <div className="h-64 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem] animate-pulse" />
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
             {[1,2,3].map(i => <div key={i} className="h-24 bg-slate-100 dark:bg-slate-800 rounded-3xl animate-pulse" />)}
          </div>
          <div className="h-96 bg-slate-100 dark:bg-slate-800 rounded-3xl animate-pulse" />
       </div>
    </div>
  );

  if (!path || !path.id) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-20 animate-fade-in">
      <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-6">
        <BookOpen className="text-slate-300" size={32} />
      </div>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 font-heading">Course Unavailable</h2>
      <p className="text-slate-500 max-w-sm mb-10 font-medium">The requested learning path could not be found in our current curriculum.</p>
      <Link to="/paths" className="px-10 py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all">
        Back to Learning Paths
      </Link>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
      className="max-w-[1400px] mx-auto pb-20 space-y-10"
    >
      {/* Header Section */}
      <div className="pro-card rounded-[2.5rem] overflow-hidden relative border-none shadow-2xl">
        <div className="h-48 bg-gradient-to-r from-indigo-600 to-primary opacity-90" />
        <div className="px-12 pb-12 -mt-16 relative">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10">
            <div className="w-40 h-40 bg-white dark:bg-slate-900 rounded-[2.5rem] p-2 shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
              <img 
                src={getCourseImage(path)} 
                className="w-full h-full object-cover rounded-[2rem] hover:scale-110 transition-transform duration-700" 
                alt="Path Thumbnail" 
              />
            </div>
            {!enrolledData ? (
              <button 
                onClick={handleEnroll} 
                disabled={enrolling} 
                className="bg-primary hover:bg-primary-hover text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-primary/30 active:scale-95"
              >
                {enrolling ? 'Enrolling...' : 'Enroll in Path'}
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <Link to={`/learning/${id}`} className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-bold hover:opacity-90 transition-all flex items-center gap-2 shadow-xl">
                  <Play size={18} fill="currentColor" /> Resume Learning
                </Link>
                <div className="flex items-center gap-4 bg-primary/10 border border-primary/20 px-6 py-3.5 rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <BarChart3 size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Progress</p>
                    <p className="text-slate-900 dark:text-white font-bold">{enrolledData.progress}% Complete</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
               <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg text-xs font-bold uppercase tracking-wider border border-slate-200 dark:border-slate-700">
                  {path.category}
               </span>
               <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">• {path.difficulty}</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 font-heading leading-tight">{path.title}</h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg lg:text-xl font-medium leading-relaxed italic border-l-4 border-primary/20 pl-6">
              "{path.description}"
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Modules & Lessons */}
        <div className="lg:col-span-8 space-y-8">
          
          <AnimatePresence>
            {activeVideo && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }} 
                animate={{ height: 'auto', opacity: 1 }} 
                exit={{ height: 0, opacity: 0 }} 
                className="bg-slate-950 rounded-[2.5rem] overflow-hidden border border-slate-900 mb-8 shadow-2xl"
              >
              <AILessonViewer
                moduleTitle={activeVideo?.title || activeVideo?.module_title || activeVideo?.moduleTitle || activeVideo?.lessonTitle || activeVideo?.name}
                courseCategory={path?.category}
                moduleId={activeVideo?.id || activeVideo?._id}
                courseId={id}
                moduleList={path.modules?.map(mod => ({
                  id: mod.id,
                  title: mod.title || mod.module_title || mod.moduleTitle,
                  completed: enrolledData?.completedModules?.includes(mod.id) || false
                }))}
                onProgressUpdate={(pct) => console.log('Progress', pct)}
              />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 font-heading">Course Curriculum</h2>
            {path.modules?.map((module, mIdx) => (
              <div key={module.id} className="pro-card overflow-hidden transition-all duration-300">
                <button 
                  onClick={() => setExpandedModules(prev => ({ ...prev, [module.id]: !prev[module.id] }))}
                  className="w-full flex items-center justify-between p-7 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all text-left"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 shadow-sm relative group-hover:shadow-md transition-all">
                       <img 
                         src={`https://picsum.photos/seed/${module.id}/200/200`} 
                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                         alt=""
                       />
                       <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center backdrop-blur-[2px]">
                          <span className="text-white font-bold text-lg">{mIdx + 1}</span>
                       </div>
                    </div>
                    <div>
                      <h3 className="text-slate-900 dark:text-white font-bold text-xl font-heading">{module.title || module.module_title || module.moduleTitle}</h3>
                      <div className="flex items-center gap-4 mt-1">
                                              <span className="text-slate-500 text-xs font-semibold flex items-center gap-1.5"><BookOpen size={14} /> {module.lessons?.length || (module.videoId || module.video_id ? 1 : 0)} Lessons</span>
                        <span className="text-slate-500 text-xs font-semibold flex items-center gap-1.5"><Code size={12} /> {module.assignments?.length || 0} Projects</span>
                      </div>
                    </div>
                  </div>
                  {expandedModules[module.id] ? <ChevronDown size={20} className="text-slate-400" /> : <ChevronRight size={20} className="text-slate-400" />}
                </button>

                <AnimatePresence>
                  {expandedModules[module.id] && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
                      <div className="p-4">
                        <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-4 w-fit">
                          <button onClick={() => setActiveTab('lessons')} className={`px-6 py-2 rounded-lg font-bold text-xs transition-all ${activeTab === 'lessons' ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' : 'text-slate-500'}`}>Lessons</button>
                          <button onClick={() => setActiveTab('assignments')} className={`px-6 py-2 rounded-lg font-bold text-xs transition-all ${activeTab === 'assignments' ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' : 'text-slate-500'}`}>Assignments</button>
                        </div>

                        {activeTab === 'lessons' ? (
                          <div className="space-y-2">
                            {module.lessons?.length > 0 ? (
                              module.lessons.map((lesson, lIdx) => (
                                <div key={lesson._id} className="flex items-center justify-between p-4 rounded-xl hover:bg-white dark:hover:bg-slate-800 transition-all group border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                                  <div className="flex items-center gap-4">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${enrolledData?.completedModules.includes(lesson._id) ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-primary'}`}>
                                      {enrolledData?.completedModules.includes(lesson._id) ? <CheckCircle size={16} /> : <PlayCircle size={16} />}
                                    </div>
                                    <div>
                                      <h4 className={`font-bold text-sm leading-tight ${enrolledData?.completedModules.includes(lesson._id) ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-white'}`}>{lesson.title}</h4>
                                      <span className="text-[11px] text-slate-500 font-medium">{lesson.duration} mins</span>
                                    </div>
                                  </div>
                                  <button 
                                    onClick={() => {
                                      if (enrolledData) {
                                        navigate(`/learning/${id}?lesson=${lesson._id}`);
                                      } else {
                                        setActiveVideo(lesson);
                                        window.scrollTo({ top: 400, behavior: 'smooth' });
                                      }
                                    }} 
                                    className="px-5 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg text-xs font-bold hover:opacity-90"
                                  >
                                    {enrolledData ? 'Start' : 'Preview'}
                                  </button>
                                </div>
                              ))
                            ) : (module.videoId || module.video_id) && (
                              <div className="flex items-center justify-between p-4 rounded-xl hover:bg-white dark:hover:bg-slate-800 transition-all group border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                                <div className="flex items-center gap-4">
                                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${enrolledData?.completedModules.includes(module.id) ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-primary'}`}>
                                    {enrolledData?.completedModules.includes(module.id) ? <CheckCircle size={16} /> : <PlayCircle size={16} />}
                                  </div>
                                  <div>
                                    <h4 className={`font-bold text-sm leading-tight ${enrolledData?.completedModules.includes(module.id) ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-white'}`}>{module.title || module.module_title}</h4>
                                    <span className="text-[11px] text-slate-500 font-medium">{module.duration} mins</span>
                                  </div>
                                </div>
                                <button 
                                  onClick={() => {
                                    if (enrolledData) {
                                      navigate(`/learning/${id}?lesson=${module.id}`);
                                    } else {
                                      setActiveVideo(module);
                                      window.scrollTo({ top: 400, behavior: 'smooth' });
                                    }
                                  }} 
                                  className="px-5 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg text-xs font-bold hover:opacity-90"
                                >
                                  {enrolledData ? 'Start' : 'Preview'}
                                </button>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="space-y-4 p-2">
                            {module.assignments?.map((assignment) => (
                              <div key={assignment.id} className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm transition-all hover:shadow-md">
                                <div className="flex justify-between items-start mb-4">
                                  <h4 className="text-slate-900 dark:text-white font-bold text-lg flex items-center gap-3">
                                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                                      <Code size={16} />
                                    </div>
                                    {assignment.title}
                                  </h4>
                                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${assignment.difficulty === 'Hard' ? 'bg-rose-50 text-rose-600' : assignment.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                    {assignment.difficulty}
                                  </span>
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed mb-6 italic">
                                  "{assignment.problemStatement}"
                                </p>
                                <button className="flex items-center gap-2.5 text-primary font-bold text-xs uppercase tracking-widest hover:text-primary-hover group">
                                  <Terminal size={14} className="group-hover:translate-x-0.5 transition-transform" /> 
                                  Begin Environment
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Path Summary */}
        <div className="lg:col-span-4 space-y-8">
          <div className="pro-card p-8 border-t-4 border-t-primary relative overflow-hidden">
             <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/5 rounded-full" />
             <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 font-heading">Path Intelligence</h3>
             <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed italic mb-8">
               "This curriculum is optimized for achieving <span className="text-primary font-bold not-italic">L5 Engineering standards</span>. I'll monitor your progress and unlock advanced modules as you master the basics."
             </p>
             <div className="space-y-6">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center text-emerald-600">
                      <Shield size={20} />
                   </div>
                   <div>
                     <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Industry Certification</p>
                     <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Verified Professional Award</p>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Users size={20} />
                   </div>
                   <div>
                     <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Students Enrolled</p>
                     <p className="text-sm font-bold text-slate-700 dark:text-slate-200">2,415 Active Learners</p>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center text-amber-600">
                      <Award size={20} />
                   </div>
                   <div>
                     <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mastery Points</p>
                     <p className="text-sm font-bold text-slate-700 dark:text-slate-200">1,200 XP Available</p>
                   </div>
                </div>
             </div>
             <button className="w-full py-4 mt-10 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all">
                Request Mentor Support
             </button>
          </div>
          
          <div className="pro-card p-8 group">
             <h4 className="font-bold text-slate-900 dark:text-white mb-4 font-heading">Target Outcome</h4>
             <p className="text-sm text-slate-500 font-medium leading-relaxed">
               Successfully completing this track prepares you for <span className="font-bold text-slate-700 dark:text-slate-200">{path.targetRole}</span> roles at elite technology companies.
             </p>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default CourseDetails;

