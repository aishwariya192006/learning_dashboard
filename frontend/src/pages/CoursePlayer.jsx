import React, { useEffect, useState, useRef } from 'react';
import ReactPlayer from 'react-player';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  CheckCircle, PlayCircle, ChevronDown, ChevronRight, 
  ArrowLeft, MessageSquare, Book, FileText, Info,
  Maximize2, Volume2, SkipForward, SkipBack, Share2, Star,
  Play, Lock, Download, Award, Clock
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import AILessonViewer from '../components/AILessonViewer';

const CoursePlayer = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeLesson, setActiveLesson] = useState(null);
  const [enrolledData, setEnrolledData] = useState(null);
  const [expandedModules, setExpandedModules] = useState({});
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [allLessons, setAllLessons] = useState([]);
 
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/courses/${id}`);
        if (!res.ok) throw new Error('Course not found');
        const courseData = await res.json();
        
        setCourse(courseData);
        const modules = courseData.modules || [];
        // Flatten lessons from all modules
        const flattenedLessons = modules.flatMap(m => 
          (m.lessons || []).map(l => ({ 
            ...l, 
            moduleTitle: m.title,
            moduleId: m._id 
          }))
        );
        setAllLessons(flattenedLessons);

        const urlParams = new URLSearchParams(window.location.search);
        const startLessonId = urlParams.get('lesson');

        if (flattenedLessons.length > 0) {
          let foundLesson = startLessonId ? flattenedLessons.find(l => String(l._id) === String(startLessonId)) : flattenedLessons[0];
          setActiveLesson(foundLesson || flattenedLessons[0]);
          if (foundLesson || flattenedLessons[0]) {
             setExpandedModules({ [(foundLesson || flattenedLessons[0]).moduleId]: true });
          }
        }

        if (user) {
          const profileRes = await fetch('http://localhost:5000/api/users/profile', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (profileRes.ok) {
            const profile = await profileRes.json();
            const enrolled = profile.enrolledPaths?.find(p => String(p.pathId?._id || p.pathId) === String(id));
            if (enrolled) {
              setEnrolledData(enrolled);
            } else {
              toast.error("Enrollment required to access content.");
              navigate(`/paths/${id}`);
            }
          }
        }
      } catch (error) {
        console.error('Error fetching course', error);
        toast.error('Failed to load course content.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, user, navigate]);

  const handleMarkComplete = async (lessonId) => {
    if (!user) return;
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
      toast.success('Lesson marked as complete');
    } catch (error) {
      toast.error('Error updating progress.');
    }
  };

  const toggleModule = (moduleId) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  const handleNext = () => {
    const currentIndex = allLessons.findIndex(l => String(l._id) === String(activeLesson?._id));
    if (currentIndex < allLessons.length - 1) {
      const next = allLessons[currentIndex + 1];
      setActiveLesson(next);
      setExpandedModules(prev => ({ ...prev, [next._id]: true }));
    } else {
      toast.success('Congratulations! You have reached the end of the track.');
    }
  };

  const handlePrevious = () => {
    const currentIndex = allLessons.findIndex(l => String(l._id) === String(activeLesson?._id));
    if (currentIndex > 0) {
      const prev = allLessons[currentIndex - 1];
      setActiveLesson(prev);
      setExpandedModules(prev => ({ ...prev, [prev._id]: true }));
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center animate-fade-in">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6" />
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Preparing Workspace...</p>
      </div>
    );
  }

  if (!course) return null;

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden font-sans selection:bg-primary/20">
      
      {/* Top Header Navigation */}
      <header className="h-16 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-6">
          <Link to={`/paths/${id}`} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg transition-all group">
            <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
          </Link>
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 hidden md:block" />
          <div>
            <h1 className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-[200px] md:max-w-md">
              {course.title}
            </h1>
            <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
              {activeLesson?.title || "Welcome to the track"}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex flex-col items-end">
            <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1.5 flex items-center gap-2">
               Overall Completion <span>•</span> {enrolledData?.progress || 0}%
            </div>
            <div className="w-48 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${enrolledData?.progress || 0}%` }}
                className="h-full bg-primary"
              />
            </div>
          </div>
          <button className="bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border border-slate-100 dark:border-slate-800">
            <Share2 size={14} /> Share
          </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        
        {/* Main Content Area (Video + Tabs) */}
        <div className="flex-1 overflow-y-auto custom-scrollbar relative bg-slate-50 dark:bg-slate-950/50">
          
          {/* AI Lesson Content Panel */}
          <div className="p-6 md:p-8 bg-slate-950/30">
            {activeLesson ? (
              <AILessonViewer
                courseId={id}
                moduleId={activeLesson.moduleId || activeLesson._id}
                moduleTitle={activeLesson.title || activeLesson.moduleTitle}
                category={course.category}
                onComplete={() => handleMarkComplete(activeLesson._id)}
                initialCompleted={enrolledData?.completedModules?.includes(activeLesson._id)}
              />
            ) : (
              <div className="w-full min-h-[400px] flex flex-col items-center justify-center p-12 text-center bg-slate-900 rounded-2xl border border-white/5">
                <div className="w-24 h-24 rounded-[2rem] bg-primary/10 flex items-center justify-center mb-8 border border-primary/20 shadow-2xl shadow-primary/5">
                  <Award size={48} className="text-primary opacity-80" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Select a Lesson</h3>
                <p className="text-slate-400 text-sm mt-3 max-w-sm font-medium leading-relaxed">
                  Start your interactive AI-powered journey by selecting a lesson from the list.
                </p>
              </div>
            )}
          </div>

          <div className="max-w-5xl mx-auto p-8 lg:p-12">
            <div className="flex flex-wrap items-center justify-between mb-10 gap-6">
              <div className="flex items-center gap-4">
                <button 
                  onClick={handlePrevious}
                  disabled={!activeLesson || allLessons.findIndex(l => l._id === activeLesson?._id) === 0}
                  className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all text-xs font-bold uppercase tracking-widest bg-white dark:bg-slate-900 px-4 py-2.5 rounded-xl shadow-sm"
                >
                  <SkipBack size={14} /> Previous
                </button>
                <button 
                  onClick={handleNext}
                  disabled={!activeLesson || allLessons.findIndex(l => l._id === activeLesson?._id) === allLessons.length - 1}
                  className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all text-xs font-bold uppercase tracking-widest bg-white dark:bg-slate-900 px-4 py-2.5 rounded-xl shadow-sm"
                >
                  Next <SkipForward size={14} />
                </button>
              </div>
              
              {activeLesson && enrolledData && !enrolledData.completedModules.includes(activeLesson._id) && (
                <button 
                  onClick={() => handleMarkComplete(activeLesson._id)}
                  className="bg-primary text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-primary-hover transition-all shadow-lg shadow-primary/20"
                >
                  Mark as Complete
                </button>
              )}
              
              {activeLesson && enrolledData && enrolledData.completedModules.includes(activeLesson._id) && (
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm bg-emerald-50 dark:bg-emerald-950/30 px-6 py-3 rounded-xl border border-emerald-100 dark:border-emerald-900/40">
                  <CheckCircle size={18} strokeWidth={2.5} /> Lesson Completed
                </div>
              )}
            </div>

            <div className="space-y-10">
              <div className="flex gap-4 border-b border-slate-100 dark:border-slate-800">
                {[
                  { id: 'overview', icon: Info, label: 'Overview' },
                  { id: 'resources', icon: Download, label: 'Resources' },
                  { id: 'qa', icon: MessageSquare, label: 'Discussion' },
                  { id: 'notes', icon: FileText, label: 'Course Notes' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-4 px-2 text-sm font-bold transition-all relative ${
                      activeTab === tab.id ? 'text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                       <tab.icon size={16} />
                       {tab.label}
                    </div>
                    {activeTab === tab.id && <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                  </button>
                ))}
              </div>

              <div className="min-h-[300px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'overview' && (
                    <motion.div 
                      key="overview"
                      initial={{ opacity: 0, x: 20 }} 
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <div>
                        <h2 className="text-2xl font-bold mb-4 font-heading text-slate-900 dark:text-white">Professional Insights</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed font-medium">
                          {course.description}
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="pro-card p-8 bg-white dark:bg-slate-900">
                          <h4 className="text-slate-900 dark:text-white font-bold text-sm mb-4">Core Competencies</h4>
                          <ul className="space-y-4">
                            {[
                              "Advanced system architecture design",
                              "Production-grade security standards",
                              "Industry-led performance optimization"
                            ].map((item, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm text-slate-500 font-medium">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="pro-card p-8 bg-slate-900 text-white">
                          <h4 className="text-white font-bold text-sm mb-4 opacity-50">Expert Tip</h4>
                          <p className="text-slate-300 text-sm leading-relaxed italic border-l-2 border-primary pl-4">
                            "Pay close attention to the structural integrity discussed at 08:30. Modern infrastructure relies heavily on these modular patterns."
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  
                  {activeTab === 'resources' && (
                    <motion.div 
                      key="resources"
                      initial={{ opacity: 0, x: 20 }} 
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <h2 className="text-2xl font-bold mb-6 font-heading">Asset Repository</h2>
                      {[
                        { title: "Production Boilerplate", type: "GitHub Repo", ext: "LINK" },
                        { title: "System Architecture Schematics", type: "Vector PDF", ext: "PDF" },
                        { title: "Deployment Specifications", type: "Technical Doc", ext: "SPEC" }
                      ].map((res, i) => (
                        <div key={i} className="flex items-center justify-between p-6 bg-white dark:bg-slate-900 pro-card hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer group border-none shadow-sm">
                          <div className="flex items-center gap-5">
                            <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                               <FileText size={20} />
                            </div>
                            <div>
                               <h4 className="font-bold text-slate-900 dark:text-white">{res.title}</h4>
                               <p className="text-xs text-slate-500 font-bold">{res.type}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-black bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded-md text-slate-400 group-hover:text-primary transition-all uppercase">{res.ext}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === 'qa' && (
                    <motion.div 
                      key="qa"
                      initial={{ opacity: 0, x: 20 }} 
                      animate={{ opacity: 1, x: 0 }}
                      className="text-center py-20 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm"
                    >
                      <MessageSquare className="mx-auto text-slate-200 dark:text-slate-800 mb-6" size={60} />
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Discussion Hub</h3>
                      <p className="text-slate-500 font-medium text-sm mb-8 max-w-xs mx-auto">No active threads yet. Start a conversation with your peers.</p>
                      <button className="px-8 py-3 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/10">Ask a Question</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Course Content Sidebar */}
        <aside className={`${sidebarOpen ? 'w-[420px]' : 'w-0'} bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800 flex flex-col transition-all duration-500 ease-in-out relative z-40`}>
          
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="absolute top-1/2 -left-4 w-8 h-12 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-l-xl flex items-center justify-center text-slate-400 hover:text-primary z-50 transition-all shadow-sm"
          >
            {sidebarOpen ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>

          <div className="p-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">Course Curriculum</h3>
              <span className="text-[11px] font-bold text-slate-500">{course.modules?.length} Modules</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50/30 dark:bg-slate-900/30">
            {allLessons.map((lesson, idx) => (
              <button
                key={lesson._id}
                onClick={() => setActiveLesson(lesson)}
                className={`w-full flex items-start gap-4 p-5 hover:bg-white dark:hover:bg-slate-800 transition-all text-left group border-r-4 ${
                  activeLesson?._id === lesson._id ? 'border-primary bg-primary/5' : 'border-transparent'
                }`}
              >
                <div className="mt-1 shrink-0">
                  {enrolledData?.completedModules.includes(lesson._id) ? (
                    <CheckCircle className="text-emerald-500" size={18} strokeWidth={2.5} />
                  ) : (
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                      activeLesson?._id === lesson._id ? 'border-primary' : 'border-slate-200 dark:border-slate-700'
                    }`}>
                      <Play size={8} fill="currentColor" className={activeLesson?._id === lesson._id ? 'text-primary' : 'text-transparent'} />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h5 className={`text-[13px] font-bold mb-1 leading-tight ${activeLesson?._id === lesson._id ? 'text-primary' : 'text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200'}`}>
                    {lesson.moduleTitle || lesson.module_title}
                  </h5>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                     <div className="flex items-center gap-1"><Clock size={10} /> {lesson.duration}m</div>
                     {enrolledData?.completedModules.includes(lesson._id) && (
                       <span className="text-emerald-500 font-black">• Completed</span>
                     )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
             <div className="p-5 rounded-[1.5rem] bg-slate-50 dark:bg-slate-800/50 hover:bg-primary/5 group transition-colors cursor-pointer border border-transparent hover:border-primary/20">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:text-primary transition-all shadow-sm">
                      <Award size={24} />
                   </div>
                   <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-0.5">Certificate</p>
                      <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Professional Award</h4>
                   </div>
                </div>
             </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

const ChevronLeft = ({ size = 16, className = "" }) => (
  <svg 
    width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" 
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

export default CoursePlayer;

