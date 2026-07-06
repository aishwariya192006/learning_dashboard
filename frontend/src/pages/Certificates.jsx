import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Award, BookOpen, Download, Clock, Zap, ArrowRight, Shield, Star, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Certificates = () => {
  const { user } = useAuth();
  const [enrolledPaths, setEnrolledPaths] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/users/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to fetch profile');
        const data = await res.json();
        
        const mappedEnrolledPaths = data.enrolledPaths?.map(ep => ({
          ...ep,
          pathData: ep.pathId ? { ...ep.pathId, id: ep.pathId._id } : null
        })) || [];

        setEnrolledPaths(mappedEnrolledPaths);
      } catch (error) {
        console.error('Error fetching certificates', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchProgress();
  }, [user]);

  if (loading) return (
    <div className="p-10 max-w-6xl mx-auto space-y-10">
      <div className="h-32 bg-slate-100 dark:bg-slate-800 rounded-[2rem] animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map(i => <div key={i} className="h-64 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem] animate-pulse" />)}
      </div>
    </div>
  );

  const completed = enrolledPaths.filter(p => p.progress === 100);
  const inProgress = enrolledPaths.filter(p => p.progress < 100);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto space-y-12 pb-20 px-6 pt-10"
    >
      <header className="space-y-3">
        <div className="flex items-center gap-3 text-primary mb-2">
          <Award size={20} className="fill-current opacity-20" />
          <span className="text-xs font-bold uppercase tracking-[0.2em]">Recognition of Excellence</span>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white font-heading tracking-tight">Achievements & Certificates</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed max-w-2xl">
          Verified digital credentials earned through rigorous assessment and project-based validation.
        </p>
      </header>

      {/* Earned Certificates */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <Shield size={24} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Verified Credentials</h2>
        </div>

        {completed.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {completed.map((item, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -8 }} 
                className="pro-card p-10 bg-white dark:bg-slate-900 border-none shadow-xl shadow-slate-200/50 dark:shadow-none relative overflow-hidden group"
              >
                <div className="absolute -top-10 -right-10 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Award size={180} className="text-primary" />
                </div>
                
                <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl mb-10 flex items-center justify-center text-emerald-500 shadow-sm border border-emerald-100 dark:border-emerald-900/50">
                   <Star size={32} />
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 font-heading leading-tight">{item.pathData?.title}</h3>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-10">Professional Level Certificate</p>
                
                <div className="flex gap-4">
                  <button className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl text-xs uppercase tracking-widest hover:opacity-90 shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
                    <Download size={16} /> Download
                  </button>
                  <Link to={`/paths/${item.pathData?._id}`} className="p-4 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-primary rounded-2xl transition-all border border-slate-100 dark:border-slate-700">
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border-2 border-dashed border-slate-100 dark:border-slate-800">
             <div className="w-20 h-20 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
               <Award className="w-10 h-10 text-slate-200" />
             </div>
             <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Complete a career track to earn your first certification</p>
             <Link to="/paths" className="inline-flex items-center gap-2 mt-8 text-primary font-bold hover:underline uppercase tracking-widest text-xs">
               Discover Curriculum <ArrowRight size={14} />
             </Link>
          </div>
        )}
      </section>

      {/* Active Paths */}
      <section className="space-y-8 pt-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-500">
            <Clock size={24} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Specializations in Progress</h2>
        </div>

        {inProgress.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {inProgress.map((item, idx) => (
              <motion.div key={idx} className="pro-card p-10 bg-white dark:bg-slate-900 border-none shadow-xl shadow-slate-200/50 dark:shadow-none">
                <div className="flex justify-between items-start mb-8">
                   <div className="pr-12">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight font-heading">{item.pathData?.title}</h3>
                      <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest">{item.pathData?.category}</p>
                   </div>
                   <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold text-sm">
                     {item.progress}%
                   </div>
                </div>
                
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full mb-10 overflow-hidden relative">
                   <motion.div 
                     initial={{ width: 0 }} 
                     animate={{ width: `${item.progress}%` }} 
                     className="h-full bg-primary rounded-full relative"
                   >
                     <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent" />
                   </motion.div>
                </div>
                
                <Link 
                  to={`/paths/${item.pathData?._id}`}
                  className="flex items-center justify-center w-full py-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl text-center text-[10px] font-bold uppercase tracking-widest hover:bg-slate-100 dark:hover:bg-slate-700 transition-all border border-slate-100 dark:border-slate-700"
                >
                  Continue Learning Module
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/20 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 text-slate-400 font-medium">
             No active learning specializations enrolled.
          </div>
        )}
      </section>
    </motion.div>
  );
};

export default Certificates;
