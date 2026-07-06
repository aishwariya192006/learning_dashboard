import React, { useRef, useCallback } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, BookOpen, Target, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MainLayout = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const mainRef = useRef(null);

  // Cursor glow effect
  const handleMouseMove = useCallback((e) => {
    const el = mainRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--cursor-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--cursor-y', `${e.clientY - rect.top}px`);
  }, []);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#020617] text-slate-200 font-sans noise-overlay">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/[0.07] rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[-15%] right-[-5%] w-[500px] h-[500px] bg-purple-600/[0.05] rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] bg-cyan-500/[0.03] rounded-full blur-[80px] animate-pulse-glow" style={{ animationDelay: '4s' }} />
      </div>

      <div className="hidden lg:block shrink-0 relative z-50">
        <Sidebar />
      </div>

      <div
        ref={mainRef}
        onMouseMove={handleMouseMove}
        className="flex flex-col flex-1 h-full overflow-hidden relative cursor-glow-wrapper"
      >
        <Topbar />

        <main className="flex-1 overflow-x-hidden overflow-y-auto relative z-10 p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="h-full flex flex-col"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Mobile Navigation */}
        <div className="lg:hidden h-[72px] glass border-t border-white/[0.04] flex items-center justify-around px-6 pb-2 shrink-0 rounded-none">
          <button onClick={() => navigate('/')} className="text-indigo-400 flex flex-col items-center gap-1 mt-2">
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[10px] font-bold">Home</span>
          </button>
          <button onClick={() => navigate('/paths')} className="text-slate-500 flex flex-col items-center gap-1 mt-2 hover:text-slate-300 transition-colors">
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px] font-medium">Courses</span>
          </button>
          {user?.role === 'admin' ? (
            <button onClick={() => navigate('/admin')} className="text-amber-500 flex flex-col items-center gap-1 mt-2 hover:text-amber-400 transition-colors">
              <Settings className="w-5 h-5" />
              <span className="text-[10px] font-bold">Admin</span>
            </button>
          ) : (
            <button onClick={() => navigate('/skill-gap')} className="text-slate-500 flex flex-col items-center gap-1 mt-2 hover:text-slate-300 transition-colors">
              <Target className="w-5 h-5" />
              <span className="text-[10px] font-medium">Goals</span>
            </button>
          )}
          <button onClick={() => navigate('/settings')} className="text-slate-500 flex flex-col items-center gap-1 mt-2 hover:text-slate-300 transition-colors">
            <Settings className="w-5 h-5" />
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
