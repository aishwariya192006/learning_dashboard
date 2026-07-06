import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  BookOpen,
  Target,
  Award,
  Settings,
  LogOut,
  Sparkles,
  Shield
} from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { title: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
    { title: 'Learning Paths', icon: <Sparkles size={18} />, path: '/paths' },
    { title: 'Skill Analyzer', icon: <Target size={18} />, path: '/skill-gap' },
    { title: 'Achievements', icon: <Award size={18} />, path: '/certificates' },
    { title: 'Settings', icon: <Settings size={18} />, path: '/settings' },
  ];

  if (user?.role === 'admin') {
    navItems.push({ title: 'Admin Panel', icon: <Shield size={18} />, path: '/admin' });
  }

  return (
    <div className="flex flex-col w-56 h-screen bg-[#020617]/80 backdrop-blur-xl border-r border-white/[0.04] relative z-50 shrink-0">
      {/* Subtle glow line at top */}
      <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      {/* Branding */}
      <div className="px-6 py-8">
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20"
          >
            <BookOpen size={18} className="fill-current" />
          </motion.div>
          <h2 className="text-xl font-bold text-white/90 tracking-tight group-hover:text-indigo-300 transition-colors">
            Academi
          </h2>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex flex-col justify-between flex-1 px-3 py-2">
        <nav className="space-y-1">
          {navItems.map((item, i) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `
                flex items-center px-4 py-2.5 text-sm font-medium transition-all duration-200 rounded-xl relative group
                ${isActive
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 shadow-[0_0_20px_rgba(99,102,241,0.05)]'
                  : 'text-slate-500 hover:text-slate-200 hover:bg-white/[0.03] border border-transparent'}
              `}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-indigo-500 rounded-r-full shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                  )}
                  <span className="mr-3">{item.icon}</span>
                  <span>{item.title}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Sign Out */}
        <div className="mt-auto px-2 pb-6">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-500 hover:text-rose-400 transition-all text-sm font-medium rounded-xl hover:bg-rose-500/[0.06] border border-transparent hover:border-rose-500/10"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
