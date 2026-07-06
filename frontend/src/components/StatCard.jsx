import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, label, value, color = 'indigo', index = 0, onClick }) => {
  const colorMap = {
    indigo: {
      iconBg: 'bg-indigo-500/10',
      iconColor: 'text-indigo-400',
      hoverBorder: 'hover:border-indigo-500/20',
      glow: 'group-hover:shadow-[0_0_30px_rgba(99,102,241,0.1)]',
    },
    purple: {
      iconBg: 'bg-purple-500/10',
      iconColor: 'text-purple-400',
      hoverBorder: 'hover:border-purple-500/20',
      glow: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]',
    },
    cyan: {
      iconBg: 'bg-cyan-500/10',
      iconColor: 'text-cyan-400',
      hoverBorder: 'hover:border-cyan-500/20',
      glow: 'group-hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]',
    },
    emerald: {
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-400',
      hoverBorder: 'hover:border-emerald-500/20',
      glow: 'group-hover:shadow-[0_0_30px_rgba(52,211,153,0.1)]',
    },
    amber: {
      iconBg: 'bg-amber-500/10',
      iconColor: 'text-amber-400',
      hoverBorder: 'hover:border-amber-500/20',
      glow: 'group-hover:shadow-[0_0_30px_rgba(251,191,36,0.1)]',
    },
    rose: {
      iconBg: 'bg-rose-500/10',
      iconColor: 'text-rose-400',
      hoverBorder: 'hover:border-rose-500/20',
      glow: 'group-hover:shadow-[0_0_30px_rgba(244,63,94,0.1)]',
    },
  };

  const c = colorMap[color] || colorMap.indigo;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -4, scale: 1.02 }}
      onClick={onClick}
      className={`glass-card p-5 group ${onClick ? 'cursor-pointer' : ''} ${c.hoverBorder} ${c.glow} transition-all duration-300`}
    >
      <div className={`w-11 h-11 rounded-xl ${c.iconBg} ${c.iconColor} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={20} />
      </div>
      <h3 className="font-bold text-white/90 text-sm">{label}</h3>
      <p className="text-[11px] text-slate-500 font-medium mt-1">{value}</p>
    </motion.div>
  );
};

export default StatCard;
