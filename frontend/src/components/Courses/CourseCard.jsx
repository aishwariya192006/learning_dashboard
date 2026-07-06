import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const getCourseImage = (course) => {
  const ids = [
    '1517694712202-14dd9538aa97', '1550745165-9bc0b252726f', '1525547710557-8024442114d3',
    '1581091226835-40b3967a8942', '1488590528505-98d2b5958782', '1515879218367-61f009e7ef23',
    '1531297484001-80022131f5a1', '1550751827-4bd374c3f58b', '1451187580459-43490279c0fa',
    '1510511459019-5d9e3ac3a626', '1519389950473-47ba0277781c', '1677442136019-21780ecad995',
    '1512941937669-90a1b58e7e9c', '1586717791821-3f44a563eb4c', '1555066931-4365d14bab8c',
    '1555949963-ff9fe0c870eb', '1558494949-ef010bfccdd1', '1563986768609-322da13575f3',
    '1581291417006-2187ec1eca42', '1535223289827-42f1e9919769', '1504639725590-34d0984388bd',
    '1531482615713-2afd69097998', '1460925895917-afdab827c52f', '1551434678-e076c223a692',
    '1504384308090-9ae36bd17309', '1518770660439-4636190af475', '1498050108023-c5249f4df085'
  ];
  const title = course.title || 'course';
  const hash = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return ids[hash % ids.length];
};

const CourseCard = ({ course, progress = 0 }) => {
  const [imgError, setImgError] = useState(false);
  const courseId = course.id || course._id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, type: 'spring', stiffness: 80 }}
      whileHover={{ scale: 1.02 }}
      className="h-full"
    >
      <Link to={`/courses/${courseId}`} className="group glass-card rounded-[32px] overflow-hidden flex flex-col h-full transition-all duration-300 relative border border-white/5 shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_32px_rgba(34,211,238,0.2)] hover:border-neon-cyan/40">
        {/* Top Image Section */}
        <div className="relative h-44 w-full bg-slate-200 dark:bg-space-dark overflow-hidden">
          {course.image && !imgError ? (
            <img 
              src={course.image} 
              alt={course.title} 
              className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" 
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full bg-slate-200 dark:bg-space-dark relative">
              <div className="absolute inset-0 bg-gradient-to-t from-space-dark via-transparent to-transparent z-10"></div>
              <img 
                src={`https://images.unsplash.com/photo-${getCourseImage(course)}?q=80&w=800&auto=format&fit=crop`} 
                alt={course.title} 
                className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700 mix-blend-luminosity hover:mix-blend-normal"
              />
            </div>
          )}
          
          {/* Rating Overlay */}
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="absolute top-4 right-4 bg-slate-200 dark:bg-space-dark/80 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/10 z-20"
          >
            <Star className="w-3.5 h-3.5 fill-neon-cyan text-neon-cyan" />
            <span className="text-xs font-bold text-slate-900 dark:text-white">4.8</span>
          </motion.div>

          {/* Play Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-200 dark:bg-space-dark/40 backdrop-blur-[2px] z-20">
             <motion.div 
               initial={{ scale: 0.8 }}
               whileInView={{ scale: 1 }}
               className="w-14 h-14 bg-neon-cyan/90 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.5)]"
             >
                <Play className="w-6 h-6 text-space-dark fill-current ml-1" />
             </motion.div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 flex flex-col flex-1 bg-gradient-to-b from-transparent to-slate-900/50">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neon-purple mb-2">
            {course.category || 'General'}
          </span>
          <h3 className="text-lg font-black text-slate-900 dark:text-white leading-snug mb-6 line-clamp-2 font-futuristic group-hover:text-neon-cyan transition-colors">
            {course.title}
          </h3>
          
          <div className="mt-auto space-y-3">
             <div className="flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <span>{course.totalDuration || course.duration || 0} MINS</span>
                <span className="text-neon-cyan">{progress}% PROGRESS</span>
             </div>
             <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                />
             </div>
          </div>
        </div>

        {/* Glow Effect on Hover */}
        <div className="absolute -inset-px bg-gradient-to-r from-neon-purple/0 via-neon-cyan/0 to-neon-purple/0 opacity-0 group-hover:opacity-10 transition-opacity rounded-[32px] pointer-events-none" />
      </Link>
    </motion.div>
  );
};

export default CourseCard;
