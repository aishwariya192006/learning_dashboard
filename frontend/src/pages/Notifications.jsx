import React, { useState } from 'react';
import { Bell, Award, BookOpen, CheckCircle, X, Settings } from 'lucide-react';

const Notifications = () => {
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    email: true,
    push: true,
    weeklyDigest: false,
    newCourses: true,
    achievements: true
  });

  const notifications = [
    { id: 1, text: "You earned the 'Fast Learner' badge!", description: "Congratulations! You completed 3 modules in record time. Keep up the great work!", icon: <Award className="w-6 h-6 text-yellow-500" />, time: "2 hours ago", read: false, type: "badge" },
    { id: 2, text: "New Course 'React Patterns' is available.", description: "A highly requested course on modern React design patterns has just been published.", icon: <BookOpen className="w-6 h-6 text-indigo-500" />, time: "1 day ago", read: true, type: "system" },
    { id: 3, text: "Reminder: Complete 'Python Basics'.", description: "You are 80% through this course. Finish the last two lessons to earn your certificate!", icon: <Bell className="w-6 h-6 text-blue-500" />, time: "2 days ago", read: true, type: "reminder" },
    { id: 4, text: "Platform Maintenance Complete", description: "SkillTrack has been successfully updated with new performance improvements.", icon: <CheckCircle className="w-6 h-6 text-emerald-500" />, time: "1 week ago", read: true, type: "system" }
  ];

  const togglePreference = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 relative transition-colors">
      <div className="flex items-center justify-between border-b dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-slate-100">Notifications</h1>
          <p className="text-gray-500 dark:text-slate-400 mt-1">Stay updated with your learning progress and platform news.</p>
        </div>
        <button 
          onClick={() => setShowSettings(true)}
          className="flex items-center text-sm font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-4 py-2 rounded-lg transition-colors focus:outline-none"
        >
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden transition-colors">
        {notifications.map((notification) => (
          <div key={notification.id} className={`p-6 border-b border-gray-50 dark:border-slate-800 flex gap-4 transition-colors hover:bg-white dark:hover:bg-slate-800/50 cursor-pointer ${!notification.read ? 'bg-indigo-50/20 dark:bg-indigo-900/10' : ''}`}>
            <div className={`mt-1 shrink-0 bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm border ${!notification.read ? 'border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/50 dark:bg-indigo-900/20' : 'border-gray-100 dark:border-slate-700'}`}>
               {notification.icon}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h3 className={`text-lg transition-colors ${!notification.read ? 'font-bold text-gray-900 dark:text-slate-100' : 'font-semibold text-gray-800 dark:text-slate-200'}`}>
                  {notification.text}
                </h3>
                <span className="text-xs font-medium text-gray-500 dark:text-slate-500 shrink-0 ml-4 pt-1">{notification.time}</span>
              </div>
              <p className="text-gray-600 dark:text-slate-400 mt-1">{notification.description}</p>
            </div>
          </div>
        ))}

        <div className="p-8 text-center bg-white dark:bg-slate-900/50 border-t border-gray-100 dark:border-slate-800">
           <div className="inline-flex items-center justify-center w-16 h-16 bg-white dark:bg-slate-800 rounded-full shadow-sm mb-4">
              <CheckCircle className="w-8 h-8 text-gray-300 dark:text-slate-600" />
           </div>
           <h3 className="text-gray-800 dark:text-slate-100 font-bold text-lg mb-1">You're all caught up!</h3>
           <p className="text-gray-500 dark:text-slate-400">No more notifications to show.</p>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 dark:bg-slate-950/60 backdrop-blur-sm px-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200 border dark:border-slate-800">
            <div className="flex justify-between items-center p-5 border-b border-gray-100 dark:border-slate-800">
              <h2 className="text-xl font-bold text-gray-800 dark:text-slate-100 flex items-center">
                 <Settings className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                 Notification Preferences
              </h2>
              <button 
                onClick={() => setShowSettings(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-slate-300 transition-colors bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 p-2 rounded-full focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-bold text-gray-500 dark:text-slate-500 uppercase tracking-wider mb-4">Delivery Methods</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-slate-200">Email Notifications</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">Receive updates directly to your inbox</p>
                    </div>
                    <button 
                      onClick={() => togglePreference('email')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${preferences.email ? 'bg-indigo-600 dark:bg-indigo-500' : 'bg-gray-200 dark:bg-slate-700'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${preferences.email ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-slate-200">Push Notifications</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">Alerts from your browser while active</p>
                    </div>
                    <button 
                      onClick={() => togglePreference('push')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${preferences.push ? 'bg-indigo-600 dark:bg-indigo-500' : 'bg-gray-200 dark:bg-slate-700'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${preferences.push ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
                <h3 className="text-sm font-bold text-gray-500 dark:text-slate-500 uppercase tracking-wider mb-4">Notification Types</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-slate-200">New Courses & Content</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">When relevant courses are released</p>
                    </div>
                    <button 
                      onClick={() => togglePreference('newCourses')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${preferences.newCourses ? 'bg-indigo-600 dark:bg-indigo-500' : 'bg-gray-200 dark:bg-slate-700'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${preferences.newCourses ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-slate-200">Achievements</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">Badges, certificates, and streaks</p>
                    </div>
                    <button 
                      onClick={() => togglePreference('achievements')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${preferences.achievements ? 'bg-indigo-600 dark:bg-indigo-500' : 'bg-gray-200 dark:bg-slate-700'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${preferences.achievements ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-slate-200">Weekly Digest</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">A summary of your learning progress</p>
                    </div>
                    <button 
                      onClick={() => togglePreference('weeklyDigest')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${preferences.weeklyDigest ? 'bg-indigo-600 dark:bg-indigo-500' : 'bg-gray-200 dark:bg-slate-700'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${preferences.weeklyDigest ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex justify-end">
              <button 
                onClick={() => setShowSettings(false)}
                className="px-5 py-2.5 bg-indigo-600 dark:bg-indigo-500 text-white font-bold rounded-xl hover:bg-indigo-700 dark:hover:bg-indigo-400 transition-colors shadow-sm focus:outline-none"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;
