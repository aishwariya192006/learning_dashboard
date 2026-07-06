import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User as UserIcon, Mail, Shield, BookOpen, Award, Clock, ChevronRight, X, Save, Edit3, Settings as SettingsIcon, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [editedEmail, setEditedEmail] = useState('');

  const handleAddSkill = async () => {
    const skill = prompt('Enter a new skill (e.g., React, Python, Docker):');
    if (skill && !profileData.skills.includes(skill)) {
      const renderToast = toast.loading('Adding skill...');
      const updatedSkills = [...(profileData.skills || []), skill];
      const result = await updateProfile({ skills: updatedSkills });
      toast.dismiss(renderToast);
      
      if (result.success) {
        setProfileData({ ...profileData, skills: updatedSkills });
        toast.success(`Skill '${skill}' added!`);
      } else {
        toast.error(result.error || 'Failed to add skill');
      }
    } else if (skill) {
      toast.error('Skill already exists!');
    }
  };

  const handleEditClick = () => {
    setEditedName(profileData.name);
    setEditedEmail(profileData.email);
    setIsEditing(true);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!editedName || !editedEmail) {
      toast.error('Name and email are required.');
      return;
    }

    const loadingToast = toast.loading('Updating profile...');
    const result = await updateProfile({ name: editedName, email: editedEmail });
    toast.dismiss(loadingToast);
    
    if (result.success) {
      setProfileData({ ...profileData, name: editedName, email: editedEmail });
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } else {
      toast.error(result.error || 'Failed to update profile.');
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/users/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to fetch profile');
        const data = await res.json();
        
        // The backend returns enrolledPaths with populated pathId (which is the course)
        // We need to match the frontend expectation
        const mappedEnrolledPaths = data.enrolledPaths?.map(ep => ({
          ...ep,
          pathData: ep.pathId ? { ...ep.pathId, id: ep.pathId._id } : null
        })) || [];

        setProfileData({
          ...data,
          enrolledPaths: mappedEnrolledPaths
        });
      } catch (error) {
        console.error('Error fetching profile', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchProfile();
    }
  }, [user]);

  if (loading) {
     return (
       <div className="max-w-6xl mx-auto py-12 px-6 animate-pulse space-y-8">
         <div className="h-64 bg-slate-100 dark:bg-slate-800 rounded-3xl" />
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 h-96 bg-slate-100 dark:bg-slate-800 rounded-3xl" />
            <div className="space-y-8">
               <div className="h-48 bg-slate-100 dark:bg-slate-800 rounded-3xl" />
               <div className="h-48 bg-slate-100 dark:bg-slate-800 rounded-3xl" />
            </div>
         </div>
       </div>
     );
  }

  const enrolledCount = profileData?.enrolledPaths?.length || 0;
  const completedCount = profileData?.enrolledPaths?.filter(p => p.progress === 100).length || 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto py-10 px-6 space-y-10"
    >
      {/* Profile Header */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden border border-slate-100 dark:border-slate-800">
        <div className="h-48 bg-gradient-to-r from-primary to-indigo-700 relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        </div>
        <div className="px-10 pb-10">
          <div className="relative flex flex-col md:flex-row justify-between items-center md:items-end -mt-16 gap-6">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6 text-center md:text-left">
              <div className="p-1.5 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl">
                <div className="w-32 h-32 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
                  <UserIcon size={64} />
                </div>
              </div>
              <div className="pb-2">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-white font-heading tracking-tight">{profileData?.name}</h1>
                <p className="text-slate-500 font-semibold flex items-center justify-center md:justify-start mt-1 capitalize gap-2">
                  <Shield size={16} className="text-primary" />
                  {profileData?.role === 'admin' ? 'Account Administrator' : 'Verified Learner'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 pb-2">
              <button 
                onClick={handleEditClick}
                className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm transition-all"
              >
                <Edit3 size={18} /> Edit Profile
              </button>
              <button 
                onClick={() => navigate('/settings')}
                className="p-3 bg-slate-900 dark:bg-primary text-white rounded-xl hover:opacity-90 shadow-lg shadow-black/10 dark:shadow-primary/20 transition-all"
              >
                <SettingsIcon size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { icon: Mail, label: 'Email Address', value: profileData?.email, color: 'text-primary bg-primary/5' },
              { icon: BookOpen, label: 'Enrolled Tracks', value: `${enrolledCount} Active`, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30' },
              { icon: Award, label: 'Certifications', value: `${completedCount} Earned`, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30' }
            ].map((stat, i) => (
              <div key={i} className="flex items-center p-6 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800/50">
                <div className={`p-4 rounded-xl shadow-sm mr-4 ${stat.color}`}>
                  <stat.icon size={22} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">{stat.label}</p>
                  <p className="font-bold text-slate-900 dark:text-white truncate">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Enrolled Courses */}
        <div className="lg:col-span-2 space-y-8">
          <div className="pro-card p-10 bg-white dark:bg-slate-900">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Learning Progress</h2>
              <Link to="/courses" className="text-sm font-bold text-primary hover:underline">View All Tracks</Link>
            </div>
            
            {enrolledCount > 0 ? (
              <div className="space-y-5">
                {profileData.enrolledPaths.map((item, idx) => (
                    <Link 
                      key={idx} 
                      to={`/paths/${item.pathData?._id}`}
                      className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-transparent hover:border-primary/20 hover:bg-white dark:hover:bg-slate-800 transition-all group shadow-sm hover:shadow-md"
                    >
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 bg-white dark:bg-slate-900 text-primary rounded-xl flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                          <BookOpen size={28} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 dark:text-white text-lg group-hover:text-primary transition-colors line-clamp-1">{item.pathData?.title || 'Course Track'}</h3>
                          <p className="text-xs text-slate-500 font-bold mt-1 inline-block px-2 py-0.5 bg-slate-200 dark:bg-slate-800 rounded uppercase tracking-wider">{item.pathData?.category || 'Professional'}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 text-right">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{item.progress}% Complete</span>
                        <div className="w-32 lg:w-40 bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${item.progress}%` }}
                            className="bg-primary h-full rounded-full shadow-[0_0_8px_rgba(37,99,235,0.4)]"
                          />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
            ) : (
              <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/40 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                <BookOpen size={64} className="mx-auto text-slate-200 dark:text-slate-700 mb-6" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No active enrollments</h3>
                <p className="text-slate-500 font-medium mb-8">Start your learning journey by exploring our career tracks.</p>
                <Link to="/courses" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 transition-all">
                  Explore Courses <ChevronRight size={18} />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-10">
          {/* Skills */}
          <div className="pro-card p-10 bg-white dark:bg-slate-900">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-heading">Core Skills</h3>
              <Plus 
                size={20} 
                className="text-primary cursor-pointer hover:scale-110 transition-transform" 
                onClick={handleAddSkill}
              />
            </div>
            <div className="flex flex-wrap gap-2.5">
              {profileData?.skills?.length > 0 ? (
                profileData.skills.map((skill, idx) => (
                  <span key={idx} className="px-5 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:bg-primary hover:text-white hover:border-primary">
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-400 font-medium italic">Define your expertise...</p>
              )}
            </div>
            <button 
              onClick={handleAddSkill}
              className="w-full mt-10 py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-bold text-xs rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-primary/30 hover:text-primary transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
            >
              <Plus size={16} /> Add Competency
            </button>
          </div>

          {/* Activity Stat */}
          <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden border border-slate-800/50">
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1 font-heading text-slate-400">Daily Goal</h3>
                <p className="text-sm text-slate-500 font-semibold mb-8">Maintain your learning streak</p>
              </div>
              
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-4xl font-bold">2.4h</p>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Learning Time</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">80%</p>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Target</p>
                </div>
              </div>
              
              <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "80%" }}
                  className="bg-primary h-full rounded-full shadow-[0_0_12px_rgba(37,99,235,0.6)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/40 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-lg pro-card p-12 bg-white dark:bg-slate-900 border-none shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)]"
            >
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-heading tracking-tight">Edit Profile</h2>
                  <p className="text-slate-500 font-medium mt-1">Update your personal information</p>
                </div>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <X size={20} className="text-slate-500" />
                </button>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-8">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                    <div className="relative">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        type="text" 
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400"
                        placeholder="e.g. John Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        type="email" 
                        value={editedEmail}
                        onChange={(e) => setEditedEmail(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400"
                        placeholder="name@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl hover:opacity-90 shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                  >
                    <Save size={18} /> Update Profile
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Profile;

