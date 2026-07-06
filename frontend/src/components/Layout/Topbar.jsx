import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSearch } from '../../context/SearchContext';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Topbar = () => {
  const { user } = useAuth();
  const { searchTerm, setSearchTerm } = useSearch();
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="h-[72px] bg-[#020617]/60 backdrop-blur-xl border-b border-white/[0.04] px-8 flex items-center justify-between shrink-0 sticky top-0 z-40">
      {/* Search Bar */}
      <div className="flex-1 max-w-md relative">
        <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-200 ${searchFocused ? 'text-indigo-400' : 'text-slate-500'}`} />
        <input
          type="text"
          placeholder="Search courses, materials..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="w-full bg-white/[0.04] border border-white/[0.06] focus:border-indigo-500/30 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:bg-white/[0.06] transition-all duration-300"
        />
      </div>

      {/* Action Icons */}
      <div className="flex items-center gap-6 ml-6">

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative text-slate-500 hover:text-indigo-400 transition-colors duration-200"
        >
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-[#020617] shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
        </motion.button>

        <div className="h-6 w-[1px] bg-white/[0.06] mx-1" />

        {/* User Profile */}
        <Link
          to="/profile"
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors duration-200">
              {user?.user_metadata?.full_name || user?.email || 'Student'}
            </p>
          </div>
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-indigo-500/20 shadow-[0_0_12px_rgba(99,102,241,0.15)] group-hover:border-indigo-500/40 transition-all duration-300">
            <img
              src={`https://ui-avatars.com/api/?name=${user?.user_metadata?.full_name || 'User'}&background=4f46e5&color=e0e7ff&size=80`}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <ChevronDown size={14} className="text-slate-500" />
        </Link>
      </div>
    </header>
  );
};

export default Topbar;
