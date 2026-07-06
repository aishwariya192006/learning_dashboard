import React from 'react';
import { motion } from 'framer-motion';
import OrbitRing from './OrbitRing';
import { useNavigate } from 'react-router-dom';

const CourseNode = ({ course, x, y, delay=0, onHover, isLocked = false, color = '#6366f1' }) => {
  const navigate = useNavigate();
  const progress = course.progress || 0;
  
  // Calculate size based on duration or level
  const baseSize = course.level === 'Advanced' ? 90 : course.level === 'Intermediate' ? 75 : 60;
  const orbitSize = baseSize + 24;

  const opacityClass = isLocked ? 'opacity-40 grayscale blur-[1px]' : 'opacity-100';
  const glowShadow = progress === 100 ? `0 0 30px ${color}` : `0 0 15px ${color}80`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, type: 'spring' }}
      className="absolute pointer-events-auto"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: 'translate(-50%, -50%)'
      }}
      onMouseEnter={() => onHover && onHover(course)}
      onMouseLeave={() => onHover && onHover(null)}
    >
      <motion.div
        whileHover={{ scale: isLocked ? 1 : 1.15 }}
        whileTap={{ scale: isLocked ? 1 : 0.95 }}
        animate={{ y: [0, -8, 0] }}
        transition={{ y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: delay % 2 } }}
        className={`relative flex items-center justify-center cursor-pointer transition-all duration-300 ${opacityClass}`}
        onClick={() => {
           if (!isLocked) navigate(`/courses/${course.id}`);
        }}
      >
        {/* Orbit Ring for Progress */}
        <OrbitRing progress={progress} size={orbitSize} color={color} />

        {/* Planet/Node Body */}
        <div 
          className="rounded-full overflow-hidden flex items-center justify-center relative border border-white/20"
          style={{
            width: baseSize,
            height: baseSize,
            boxShadow: `inset 0 -10px 20px rgba(0,0,0,0.6), ${glowShadow}`
          }}
        >
          {/* Node Background / Image */}
          {course.thumbnail || course.thumbnail_url || course.image_url ? (
            <img 
              src={course.thumbnail || course.thumbnail_url || course.image_url} 
              alt={course.title}
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80 scale-125"
            />
          ) : null}
          
          <div 
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${color}40 0%, ${color} 40%, #000 100%)`,
              opacity: 0.9
            }}
          />

          {/* Title Text */}
          <span className="relative z-10 text-[10px] font-bold text-center leading-tight px-2 text-white drop-shadow-md">
            {course.title.length > 20 ? course.title.substring(0, 18) + '...' : course.title}
          </span>
          
          {progress === 100 && (
             <div className="absolute bottom-2 right-2 w-3 h-3 bg-emerald-400 rounded-full border border-black shadow-[0_0_8px_#34d399]" />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CourseNode;
