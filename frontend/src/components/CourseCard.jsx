import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const levelBadgeClass = {
  Beginner: 'badge-beginner',
  Intermediate: 'badge-intermediate',
  Advanced: 'badge-advanced',
};

const CourseCard = ({ course, index = 0 }) => {
  const navigate = useNavigate();
  const progress = course.progress || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -8, rotateX: 2, rotateY: -1 }}
      className="glass-card group cursor-pointer overflow-hidden flex flex-col"
      style={{ perspective: '1000px' }}
      onClick={() => navigate(`/courses/${course.id}`)}
    >
      {/* Thumbnail with gradient overlay */}
      <div className="h-40 w-full relative overflow-hidden">
        {course.thumbnail || course.thumbnail_url || course.image_url ? (
          <img
            src={course.thumbnail || course.thumbnail_url || course.image_url}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900/50 to-purple-900/50">
            <BookOpen size={36} className="text-indigo-400/50 mb-2" />
            <span className="text-[10px] font-medium text-indigo-300/60 px-4 text-center line-clamp-2">
              {course.title}
            </span>
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80" />

        {/* Floating level badge */}
        <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${levelBadgeClass[course.level] || 'badge-beginner'}`}>
          {course.level || 'Beginner'}
        </div>

        {/* Play icon on hover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <div className="w-12 h-12 rounded-full bg-indigo-500/80 backdrop-blur-sm flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <PlayCircle size={24} className="text-white" />
          </div>
        </motion.div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-white/90 text-sm leading-snug mb-2 line-clamp-2 group-hover:text-indigo-300 transition-colors duration-300">
          {course.title}
        </h3>

        <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium mb-4">
          <div className="flex items-center gap-1">
            <PlayCircle size={11} />
            <span>{course.duration || 'Flexible'}</span>
          </div>
          {course.category && (
            <span className="px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-500 text-[10px]">
              {course.category}
            </span>
          )}
        </div>

        {/* Progress */}
        <div className="mt-auto">
          <div className="flex justify-between text-[11px] font-semibold mb-2">
            <span className="text-slate-400">Progress</span>
            <span className="text-indigo-400">{progress}%</span>
          </div>
          <div className="progress-bar-glow">
            <motion.div
              className="fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/courses/${course.id}`);
            }}
            className="w-full mt-4 py-2.5 rounded-xl btn-ghost text-xs flex items-center justify-center gap-2"
          >
            Continue Learning
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
