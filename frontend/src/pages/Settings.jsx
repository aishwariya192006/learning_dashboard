import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { 
  User, 
  Mail, 
  Lock, 
  Bell, 
  Shield, 
  Eye, 
  Moon, 
  Sun,
  ChevronRight,
  Save,
  Trash2,
  Smartphone,
  Globe,
  Database,
  Key
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Settings = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('account');

  // Form State
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });

  // Toggle States
  const [notifications, setNotifications] = useState({
    updates: true,
    messages: false,
    reminders: false
  });

  const [privacy, setPrivacy] = useState({
    visibility: true,
    analytics: true,
    recommendations: true
  });

  const handleSaveAccount = async () => {
    const loadingToast = toast.loading('Updating preferences...');
    const result = await updateProfile(formData);
    toast.dismiss(loadingToast);
    
    if (result.success) {
      toast.success('Account preferences saved!');
    } else {
      toast.error(result.error || 'Failed to update preferences');
    }
  };

  const tabs = [
    { id: 'account', label: 'Account Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Data', icon: Shield },
    { id: 'security', label: 'Security & Login', icon: Lock },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-10 py-10 px-6"
    >
      <header>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white font-heading tracking-tight">Platform Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium text-lg">Configure your personal preferences and enterprise account settings.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Nav */}
        <div className="w-full lg:w-72 shrink-0">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-bold transition-all ${
                    activeTab === tab.id 
                      ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                      : 'text-slate-500 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <Icon size={20} />
                    <span>{tab.label}</span>
                  </div>
                  {activeTab === tab.id && <ChevronRight size={16} />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {activeTab === 'account' && (
              <motion.div 
                key="account"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="pro-card p-10 bg-white dark:bg-slate-900 border-none shadow-xl shadow-slate-200/50 dark:shadow-none space-y-10"
              >
                <section className="space-y-8">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">General Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2.5">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Full Documentation Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="text" 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400"
                        />
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Official Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="email" 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                <hr className="border-slate-100 dark:border-slate-800/50" />

                <section className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Public Visibility</h3>
                      <p className="text-slate-500 font-medium text-sm mt-1 max-w-lg">Enable this to allow other certified learners to view your progression and professional achievements.</p>
                    </div>
                    <div 
                      onClick={() => setPrivacy({...privacy, visibility: !privacy.visibility})}
                      className={`relative inline-flex items-center h-7 w-12 rounded-full cursor-pointer transition-colors duration-200 focus:outline-none ${privacy.visibility ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
                    >
                      <span className={`inline-block w-5 h-5 transform bg-white rounded-full transition-transform duration-200 ${privacy.visibility ? 'translate-x-6' : 'translate-x-1'}`} />
                    </div>
                  </div>
                </section>

                <div className="pt-6">
                  <button 
                    onClick={handleSaveAccount}
                    className="flex items-center gap-2 px-10 py-4 bg-primary text-white font-bold text-sm rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-primary/20"
                  >
                    <Save size={18} />
                    Commit Changes
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div 
                key="notifications"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="pro-card p-10 bg-white dark:bg-slate-900 border-none shadow-xl shadow-slate-200/50 dark:shadow-none space-y-10"
              >
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Email Preferences</h3>
                  <p className="text-slate-500 font-medium text-sm mt-1">Select which updates deliver directly to your inbox.</p>
                </div>
                <div className="space-y-8">
                  {[
                    { id: 'updates', title: 'Content Updates', desc: 'Alerts regarding new lessons and track modifications.' },
                    { id: 'messages', title: 'Professional Messages', desc: 'Direct communications from platform mentors and peers.' },
                    { id: 'reminders', title: 'Deadline Reminders', desc: 'Proactive alerts for your scheduled learning goals.' }
                  ].map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-12 group bg-slate-50 dark:bg-slate-800/20 p-6 rounded-2xl">
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-base">{item.title}</h4>
                        <p className="text-sm text-slate-500 font-medium mt-1">{item.desc}</p>
                      </div>
                      <div 
                        onClick={() => setNotifications({...notifications, [item.id]: !notifications[item.id]})}
                        className={`relative inline-flex items-center h-7 w-12 rounded-full cursor-pointer transition-colors duration-200 focus:outline-none ${notifications[item.id] ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
                      >
                        <span className={`inline-block w-5 h-5 transform bg-white rounded-full transition-transform duration-200 ${notifications[item.id] ? 'translate-x-6' : 'translate-x-1'}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'privacy' && (
              <motion.div 
                key="privacy"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-10"
              >
                <div className="pro-card p-10 bg-white dark:bg-slate-900 space-y-10">
                  <section className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Data Insights</h3>
                        <p className="text-sm text-slate-500 font-medium mt-1">Manage how your activity data is utilized for personalization.</p>
                      </div>
                      <div 
                        onClick={() => setPrivacy({...privacy, visibility: !privacy.visibility})}
                        className={`relative inline-flex items-center h-7 w-12 rounded-full cursor-pointer transition-colors duration-200 focus:outline-none ${privacy.visibility ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
                      >
                        <span className={`inline-block w-5 h-5 transform bg-white rounded-full transition-transform duration-200 ${privacy.visibility ? 'translate-x-6' : 'translate-x-1'}`} />
                      </div>
                    </div>
                  </section>

                  <hr className="border-slate-100 dark:border-slate-800/50" />

                  <section className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Platform Analytics</h3>
                    <div className="space-y-6">
                      {[
                        { id: 'analytics', title: 'Performance Metrics', icon: Database, desc: 'Anonymous usage data to help us optimize the learning environment.' },
                        { id: 'recommendations', title: 'Curated Recommendations', icon: Globe, desc: 'AI-driven suggestions based on your professional interests.' }
                      ].map((item) => (
                        <div key={item.id} className="flex items-center justify-between gap-8 p-6 bg-slate-50 dark:bg-slate-800/30 rounded-2xl">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-white dark:bg-slate-900 rounded-xl text-primary shadow-sm">
                               <item.icon size={20} />
                            </div>
                            <div>
                               <h4 className="font-bold text-slate-900 dark:text-white text-sm">{item.title}</h4>
                               <p className="text-xs text-slate-500 font-medium mt-1">{item.desc}</p>
                            </div>
                          </div>
                          <div 
                            onClick={() => setPrivacy({...privacy, [item.id]: !privacy[item.id]})}
                            className={`relative inline-flex items-center h-6 w-11 rounded-full cursor-pointer transition-colors duration-200 focus:outline-none ${privacy[item.id] ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
                          >
                            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200 ${privacy[item.id] ? 'translate-x-6' : 'translate-x-1'}`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <hr className="border-slate-100 dark:border-slate-800/50" />

                  <section className="space-y-4">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Data Portability</h3>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">Request full export of your personal assets, including course records, performance metrics, and verified certifications.</p>
                    <button className="px-8 py-3 bg-slate-900 dark:bg-slate-800 text-white font-bold text-xs rounded-xl hover:opacity-90 transition-all flex items-center gap-2">
                       Request Full Export
                    </button>
                  </section>
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div 
                key="security"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-10"
              >
                {/* Password section */}
                <div className="pro-card p-10 bg-white dark:bg-slate-900 space-y-10">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Security Protocol</h3>
                  <div className="space-y-8">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2.5">
                          <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Current Password</label>
                          <input type="password" placeholder="••••••••" className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all" />
                        </div>
                        <div className="space-y-2.5">
                          <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">New Secure Password</label>
                          <input type="password" placeholder="••••••••" className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all" />
                        </div>
                     </div>
                     <div className="flex flex-col md:flex-row items-center justify-between p-6 bg-primary/5 rounded-2xl border border-primary/10 gap-6">
                        <div className="flex items-center gap-5">
                          <div className="w-12 h-12 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-primary shadow-sm border border-primary/5">
                            <Key size={24} />
                          </div>
                          <div>
                            <p className="text-base font-bold text-slate-900 dark:text-white">Multi-Factor Authentication</p>
                            <p className="text-xs text-slate-500 font-medium">Add an essential secondary layer of identity verification.</p>
                          </div>
                        </div>
                        <button className="px-8 py-3 bg-primary text-white text-xs font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all">Configure</button>
                     </div>
                     <button className="px-10 py-4 bg-slate-900 dark:bg-slate-800 text-white font-bold text-sm rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-black/10">Commit Security Update</button>
                  </div>
                </div>

                {/* Active Sessions */}
                <div className="pro-card p-10 bg-white dark:bg-slate-900 space-y-8">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white font-heading">Verified Sessions</h3>
                  <div className="space-y-4">
                    {[
                      { device: 'Workstation High Sierra • Chrome', location: 'London, UK', status: 'Primary Session', active: true },
                      { device: 'Mobile Application • iOS', location: 'London, UK', status: 'Last connected 2h ago', active: false }
                    ].map((session, idx) => (
                      <div key={idx} className="flex items-center justify-between p-5 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800/50">
                        <div className="flex items-center gap-5">
                          <div className="w-12 h-12 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center text-slate-400">
                             {session.device.includes('Mobile') ? <Smartphone size={20} /> : <Eye size={20} />}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">{session.device}</p>
                            <p className="text-xs text-slate-500 font-medium">{session.location}</p>
                          </div>
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-100 dark:border-slate-800/50 ${session.active ? 'text-emerald-500' : 'text-slate-400'}`}>
                          {session.status}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button className="text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors uppercase tracking-widest pl-2">Terminate all remote sessions</button>
                </div>

                <div className="bg-rose-50 dark:bg-rose-950/20 rounded-[2.5rem] p-10 border border-rose-100 dark:border-rose-900/30 space-y-6">
                  <h3 className="text-xl font-bold text-rose-900 dark:text-rose-100 font-heading">Account Termination</h3>
                  <p className="text-sm text-rose-600 dark:text-rose-400 font-medium leading-relaxed max-w-xl">Permanently erase your professional credentials, course progress, and earned certifications. This action is irreversible.</p>
                  <button className="flex items-center gap-2 px-8 py-3 bg-rose-600 text-white font-bold text-sm rounded-xl hover:bg-rose-700 transition-all shadow-lg shadow-rose-200 dark:shadow-none">
                    <Trash2 size={16} />
                    Delete Professional Account
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;

