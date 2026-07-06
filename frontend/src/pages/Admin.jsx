import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Settings, Plus, Trash2, Edit, BookOpen, Map, Shield, Layout, ChevronRight, Search } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Admin = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [paths, setPaths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('courses');
  
  // Basic form states for course
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [courseFormData, setCourseFormData] = useState({ title: '', description: '', level: 'Beginner', skill: '', duration: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [coursesRes, pathsRes] = await Promise.all([
        fetch('http://localhost:5000/api/courses'),
        fetch('http://localhost:5000/api/paths')
      ]);
      
      if (!coursesRes.ok || !pathsRes.ok) throw new Error('Failed to fetch admin data');
      
      const coursesData = await coursesRes.json();
      const pathsData = await pathsRes.json();
      
      setCourses(coursesData.map(c => ({ ...c, id: c._id })));
      setPaths(pathsData.map(p => ({ ...p, id: p._id })));
    } catch (error) {
      console.error('Error fetching admin data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/courses', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(courseFormData)
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Error creating course');
      }

      setShowCourseForm(false);
      setCourseFormData({ title: '', description: '', level: 'Beginner', skill: '', duration: 0 });
      fetchData();
    } catch (error) {
      alert('Error creating course: ' + error.message);
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/courses/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) throw new Error('Error deleting course');
      fetchData();
    } catch (error) {
      alert('Error deleting course: ' + error.message);
    }
  };

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto space-y-10 py-10 px-6"
    >
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 text-primary mb-2">
            <Shield size={20} className="fill-current opacity-20" />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Administrative Control</span>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white font-heading tracking-tight">System Infrastructure</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium text-lg">Manage educational assets, curriculum structure, and learning tracks.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="bg-white dark:bg-slate-900 px-5 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-sm">
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Status</p>
              <p className="text-sm font-bold text-emerald-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Operational
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="pro-card bg-white dark:bg-slate-900 border-none shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden">
        <div className="flex border-b border-slate-100 dark:border-slate-800">
          <button 
            className={`flex items-center px-8 py-5 font-bold text-sm transition-all relative ${activeTab === 'courses' ? 'text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
            onClick={() => setActiveTab('courses')}
          >
            <BookOpen className="w-4 h-4 mr-3" />
            Enterprise Courses
            {activeTab === 'courses' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
          <button 
             className={`flex items-center px-8 py-5 font-bold text-sm transition-all relative ${activeTab === 'paths' ? 'text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
             onClick={() => setActiveTab('paths')}
          >
            <Map className="w-4 h-4 mr-3" />
            Learning Paths
            {activeTab === 'paths' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
        </div>

        <div className="p-10">
          <AnimatePresence mode="wait">
            {activeTab === 'courses' && (
              <motion.div 
                key="courses"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Course Directory</h2>
                    <p className="text-sm text-slate-500 font-medium">{courses.length} educational modules registered</p>
                  </div>
                  <button 
                    onClick={() => setShowCourseForm(!showCourseForm)}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-primary rounded-xl hover:opacity-90 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
                  >
                    <Plus className="w-4 h-4" />
                    {showCourseForm ? 'Dismiss Form' : 'New Curated Course'}
                  </button>
                </div>

                {showCourseForm && (
                  <motion.form 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleCourseSubmit} 
                    className="bg-slate-50 dark:bg-slate-800/40 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-8 space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Asset Title</label>
                        <input type="text" required value={courseFormData.title} onChange={e => setCourseFormData({...courseFormData, title: e.target.value})} className="w-full px-4 py-3.5 bg-white dark:bg-slate-900 border-none rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all" placeholder="e.g. Strategic Management Fundamentals" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Target Skill Competency</label>
                        <input type="text" required value={courseFormData.skill} onChange={e => setCourseFormData({...courseFormData, skill: e.target.value})} className="w-full px-4 py-3.5 bg-white dark:bg-slate-900 border-none rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all" placeholder="e.g. Leadership" />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                         <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Educational Abstract</label>
                         <textarea required value={courseFormData.description} onChange={e => setCourseFormData({...courseFormData, description: e.target.value})} className="w-full px-4 py-3.5 bg-white dark:bg-slate-900 border-none rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all" rows="3" placeholder="Detailed description of course objectives..."></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Proficiency Level</label>
                        <select value={courseFormData.level} onChange={e => setCourseFormData({...courseFormData, level: e.target.value})} className="w-full px-4 py-3.5 bg-white dark:bg-slate-900 border-none rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all appearance-none">
                          <option value="Beginner">Entry Level</option>
                          <option value="Intermediate">Professional</option>
                          <option value="Advanced">Executive / Specialist</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Curriculum Hours</label>
                        <input type="number" required value={courseFormData.duration} onChange={e => setCourseFormData({...courseFormData, duration: e.target.value})} className="w-full px-4 py-3.5 bg-white dark:bg-slate-900 border-none rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all" />
                      </div>
                    </div>
                    <div className="pt-4">
                      <button type="submit" className="w-full md:w-auto px-10 py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-emerald-200 dark:shadow-none">
                        Deploy Course Asset
                      </button>
                    </div>
                  </motion.form>
                )}

                <div className="overflow-hidden bg-slate-50 dark:bg-slate-900/50 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                  <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                    <thead className="bg-slate-100/50 dark:bg-slate-800/50">
                      <tr>
                        <th className="px-8 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Educational Asset</th>
                        <th className="px-8 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Competency</th>
                        <th className="px-8 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Tier</th>
                        <th className="px-8 py-4 text-right text-[11px] font-bold text-slate-400 uppercase tracking-widest">Management</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {courses.map(course => (
                        <tr key={course.id} className="hover:bg-white dark:hover:bg-slate-800 transition-all group">
                          <td className="px-8 py-6">
                            <div className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{course.title}</div>
                            <div className="text-[11px] text-slate-500 font-bold mt-1 uppercase tracking-wider">Course Loaded</div>
                          </td>
                          <td className="px-8 py-6">
                            <span className="px-3 py-1.5 bg-primary/5 text-primary rounded-lg text-xs font-bold border border-primary/10">{course.skill || course.category}</span>
                          </td>
                          <td className="px-8 py-6">
                            <span className={`text-[11px] font-bold uppercase tracking-wider ${
                              course.level === 'Advanced' ? 'text-amber-600' : 
                              course.level === 'Intermediate' ? 'text-primary' : 
                              'text-emerald-600'
                            }`}>{course.level}</span>
                          </td>
                          <td className="px-8 py-6 text-right space-x-2">
                            <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-all"><Edit size={18} /></button>
                            <button onClick={() => handleDeleteCourse(course.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'paths' && (
              <motion.div 
                key="paths"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Certification Pathways</h2>
                    <p className="text-sm text-slate-500 font-medium">Curating structured career development routes</p>
                  </div>
                  <button 
                    className="flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-primary rounded-xl hover:opacity-90 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
                  >
                    <Plus className="w-4 h-4" />
                    Initialize Path
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {paths.map(path => (
                      <div key={path._id} className="p-8 bg-slate-50 dark:bg-slate-800/30 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 relative group hover:border-primary/20 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm hover:shadow-xl">
                        <div className="absolute top-6 right-6 flex opacity-0 group-hover:opacity-100 transition-opacity gap-2">
                           <button className="p-2.5 bg-white dark:bg-slate-900 text-slate-400 hover:text-primary rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 transition-all"><Edit size={16} /></button>
                           <button className="p-2.5 bg-white dark:bg-slate-900 text-slate-400 hover:text-rose-600 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 transition-all"><Trash2 size={16} /></button>
                        </div>
                        <div className="flex items-center gap-3 text-primary mb-4">
                           <Layout size={20} />
                           <span className="text-[10px] font-black uppercase tracking-[0.2em]">Career Track</span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading mb-2 pr-12">{path.title || path.pathName}</h3>
                        <p className="text-sm text-primary font-bold mb-4 flex items-center gap-2">
                           <Shield size={14} /> Professional {path.targetRole} Path
                        </p>
                        <p className="text-sm text-slate-500 font-medium mb-8 line-clamp-2 leading-relaxed">{path.description}</p>
                        
                        <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
                          <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                             <BookOpen size={14} />
                             {path.courses?.length || 0} Core Assets
                          </div>
                          <button className="flex items-center gap-1.5 text-xs font-black text-primary hover:underline uppercase tracking-widest">
                             Architecture <ChevronRight size={14} />
                          </button>
                        </div>
                      </div>
                   ))}
                   {paths.length === 0 && (
                     <div className="col-span-2 text-center py-20 text-slate-400 bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
                        <Map size={48} className="mx-auto mb-4 opacity-20" />
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No infrastructure defined</h3>
                        <p className="font-medium">Define your first career path to begin professional onboarding.</p>
                     </div>
                   )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default Admin;

