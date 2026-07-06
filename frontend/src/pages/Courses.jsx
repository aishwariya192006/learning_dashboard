import React, { useState, useEffect } from 'react';
import { useSearch } from '../context/SearchContext';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, Star, ArrowRight, Filter, Search as SearchIcon, Layers, Zap, Target, Brain, Database, Layout, Briefcase, PieChart, Paintbrush, Megaphone, MessageSquare, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

const categoryIcons = {
  "Web Development": Layout,
  "Frontend Development": Zap,
  "Backend Development": Database,
  "Programming & DSA": Layers,
  "Data Science & AI": Brain,
  "Business & Management": Briefcase,
  "Finance & Accounting": PieChart,
  "Design & Creativity": Paintbrush,
  "Marketing": Megaphone,
  "Communication & Soft Skills": MessageSquare,
  "Health & Lifestyle": Heart
};

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const { searchTerm } = useSearch();

  useEffect(() => {
    // Handle URL parameters for landing from Dashboard "Explore by Field"
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    if (catParam) {
      setActiveCategory(catParam);
    }
  }, []);

  const categories = [
    'All', 
    'Web Development', 'Frontend Development', 'Backend Development', 'Data Science & AI', 'Programming & DSA',
    'Business & Management', 'Finance & Accounting', 'Design & Creativity', 'Marketing', 'Communication & Soft Skills', 'Health & Lifestyle'
  ];

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data, error } = await supabase.from('courses').select('*');
        if (error) throw error;
        
        setCourses(data || []);
      } catch (err) {
        console.error('Error fetching courses', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter(course => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) return (
    <div className="flex flex-col gap-8 p-10 max-w-7xl mx-auto">
      <div className="h-24 w-full bg-slate-100 dark:bg-slate-800 rounded-3xl animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="h-80 bg-slate-100 dark:bg-slate-800 rounded-3xl animate-pulse" />
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 pb-24 animate-fade-in">
      {/* Dynamic Header */}
      <header className="mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-primary font-bold text-xs uppercase tracking-[0.2em] mb-3">
              <Layers size={18} /> Deep Learning Catalog
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white font-heading tracking-tight mb-4">
              Explore All <span className="text-primary italic">Fields</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed">
              From foundational architecture to advanced machine learning systems. 
              Master every domain with our integrated curriculum.
            </p>
          </div>
          
          <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
             <div className="flex -space-x-3 ml-2">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900" src={`https://api.dicebear.com/8.x/avataaars/svg?seed=user${i}`} alt="" />
                ))}
             </div>
             <div className="pr-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Students Active</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">12.4k+ Learning</p>
             </div>
          </div>
        </div>

        {/* Category Selection Carousel */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map(cat => {
            const Icon = categoryIcons[cat];
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-3 px-6 py-4 rounded-2xl text-xs font-bold transition-all border-2 whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20 scale-105 z-10' 
                    : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-500 hover:border-primary/40'
                }`}
              >
                {Icon && <Icon size={14} className={activeCategory === cat ? 'text-white' : 'text-primary'} />}
                {cat}
              </button>
            );
          })}
        </div>
      </header>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
        <AnimatePresence mode="popLayout">
          {filteredCourses.map((course) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={course.id}
              className="group bg-white dark:bg-slate-900 rounded-[2.5rem] p-5 flex flex-col hover:shadow-2xl hover:shadow-primary/5 transition-all border border-slate-100 dark:border-slate-800 relative overflow-hidden"
            >
              {/* Category Badge on Image */}
              <div className="h-52 relative rounded-[2rem] overflow-hidden mb-6">
                 <img src={course.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={course.title} />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all" />
                 <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-primary rounded-xl shadow-lg">
                      {course.category}
                    </span>
                 </div>
              </div>

              <div className="flex-1 flex flex-col px-2">
                <div className="flex items-center justify-between mb-3">
                   <div className="flex text-amber-400 text-[10px]">
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                   </div>
                   <span className={`text-[10px] font-black uppercase tracking-widest ${
                     course.level === 'Advanced' ? 'text-rose-500' : 
                     course.level === 'Intermediate' ? 'text-primary' : 'text-emerald-500'
                   }`}>
                     {course.level}
                   </span>
                </div>

                <Link to={`/paths/${course.id}`}>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 font-heading leading-tight group-hover:text-primary transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                </Link>

                <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 line-clamp-2 font-medium">
                  {course.description}
                </p>

                <div className="mt-auto pt-6 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <div className="flex items-center gap-1.5"><Clock size={14} /> {Math.floor((course.total_duration || 3600) / 3600)}h</div>
                    <div className="flex items-center gap-1.5"><BookOpen size={14} /> 4 Modules</div>
                  </div>
                  <Link 
                    to={`/paths/${course.id}`}
                    className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all shadow-sm"
                  >
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-32 bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
           <SearchIcon size={64} className="mx-auto text-slate-200 mb-6" />
           <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No Courses Found</h3>
           <p className="text-slate-500 font-medium">Try adjusting your search or category filters.</p>
        </div>
      )}
    </div>
  );
};

export default Courses;
