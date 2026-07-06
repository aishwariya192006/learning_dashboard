import React from 'react';
import { Target, ArrowRight, BookOpen, Clock, Briefcase, Award, Map, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSearch } from '../context/SearchContext';
import { motion } from 'framer-motion';

const LearningPaths = () => {
  const [paths, setPaths] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [activeCategory, setActiveCategory] = React.useState('All');
  const { searchTerm } = useSearch();

  const categories = [
    'All', 
    'Web Development', 'Frontend Development', 'Backend Development', 'Data Science & AI', 'Programming & DSA',
    'Business & Management', 'Finance & Accounting', 'Design & Creativity', 'Marketing', 'Communication & Soft Skills', 'Health & Lifestyle'
  ];

  // Dynamic relevant images based on course category/title using 100% verified Unsplash IDs
  const getCourseImage = (path) => {
    if (!path) return "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop";
    const cat = (path.category || '').toLowerCase();
    const title = (path.title || '').toLowerCase();
    
    // UI/UX & Frontend (Desk view, design)
    if (cat.includes('frontend') || title.includes('ui') || title.includes('design')) {
      return `https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop`; 
    }
    // Web Development general & React (Macbook code)
    if (cat.includes('web') || title.includes('react') || title.includes('javascript') || title.includes('html')) {
      return `https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop`; 
    }
    // Backend & Cyber & Systems (Matrix code screen)
    if (cat.includes('backend') || title.includes('system') || cat.includes('security')) {
      return `https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=800&auto=format&fit=crop`; 
    }
    // Data Sci, AI, Database (Machine learning / generic data code)
    if (cat.includes('data') || cat.includes('ai') || title.includes('machine learning') || title.includes('sql') || title.includes('problem')) {
      return `https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop`; 
    }
    // Python & C & Basic Programming (IDE with plant)
    if (title.includes('python') || title.includes('c++') || title.includes('c#') || title.includes('fundamentals')) {
      return `https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop`; 
    }

    // Specific Course Overrides
    if (title.toLowerCase().includes('sustainable living')) {
      return `https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=800&auto=format&fit=crop`;
    }
    if (title.toLowerCase().includes('culinary arts')) {
      return `https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800`;
    }
    if (title.toLowerCase().includes('stress management')) {
      return `https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop`;
    }
    if (title.toLowerCase().includes('git') || title.toLowerCase().includes('github')) {
      return `https://images.unsplash.com/photo-1618401471353-b98aadebc25a?q=80&w=800&auto=format&fit=crop`;
    }

    // Default programming fallback (General dark code)
    return `https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop`; 
  };

  React.useEffect(() => {
    const fetchPaths = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/courses');
        if (!res.ok) throw new Error('Failed to fetch paths');
        const data = await res.json();
        
        // Map _id to id
        const mappedData = data.map(path => ({
          ...path,
          id: path._id
        }));

        setPaths(mappedData || []);
      } catch (error) {
        console.error('Error fetching paths', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPaths();
  }, []);

  const filteredPaths = paths.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) return (
    <div className="flex flex-col gap-10 p-10 max-w-7xl mx-auto">
      <div className="h-32 w-1/2 bg-slate-100 dark:bg-slate-800 rounded-3xl animate-pulse mx-auto" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="h-96 bg-slate-100 dark:bg-slate-800 rounded-3xl animate-pulse" />
        <div className="h-96 bg-slate-100 dark:bg-slate-800 rounded-3xl animate-pulse" />
      </div>
    </div>
  );

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-20 px-6 animate-fade-in">
      <div className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-slate-800 dark:to-slate-900 rounded-[2rem] p-8 md:p-12 mb-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="relative z-10 max-w-2xl">
          <p className="text-slate-500 dark:text-slate-400 font-medium mb-1 tracking-wide">Explore and Master</p>
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight font-heading mb-4">
            Curated Learning Paths
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 max-w-lg leading-relaxed">
            Follow our structured curriculum designed to take you from beginner to professional. 
            Choose your track and start your journey today.
          </p>
          
          <Link 
            to="/dashboard" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-indigo-200 dark:shadow-none group"
          >
            <Map size={18} className="group-hover:rotate-12 transition-transform" />
            View Visual Skill Universe
          </Link>
        </div>
        

        {/* Abstract background effect */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-30 pointer-events-none">
           <svg viewBox="0 0 400 400" className="w-full h-full text-blue-500" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M50 400 C 100 200, 300 100, 400 -50" strokeWidth="8" opacity="0.3"/>
              <path d="M100 450 C 150 250, 350 150, 450 0" strokeWidth="4" opacity="0.5"/>
              <path d="M0 350 C 50 150, 250 50, 350 -100" strokeWidth="12" opacity="0.1"/>
           </svg>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all border-2 ${
              activeCategory === cat 
                ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-500 hover:border-primary/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 xl:gap-12">
        {Array.isArray(filteredPaths) && filteredPaths.map((path, idx) => (
          <motion.div 
            key={path.id}
            whileHover={{ y: -4 }}
            className="bg-white dark:bg-slate-900 rounded-[2rem] p-4 flex flex-col shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-800"
          >
            {/* Edge-to-edge style image with slight padding */}
            <div className="h-48 relative rounded-3xl overflow-hidden mb-5">
               {/* Using abstract AI/Developer 3D style images from Dicebear or Unsplash equivalent */}
               <img 
                 src={path.thumbnail || getCourseImage(path)} 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                 alt={path.title}
               />
               
               {/* Progress Badge (Optional decoration) */}
               {Math.random() > 0.5 && (
                 <div className="absolute top-4 right-0 bg-emerald-400 text-white px-3 py-1 text-[10px] font-bold rounded-l-full shadow-md z-10">
                   {Math.floor(Math.random() * 100)}% Completed
                 </div>
               )}
            </div>

            <div className="flex-1 flex flex-col px-2">
              <Link to={`/paths/${path.id}`}>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 font-heading leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {path.title}
                </h3>
              </Link>
              
              {/* Instructor Information */}
              <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-2">
                    <img className="w-8 h-8 rounded-full" src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${path.id}instructor`} alt="Instructor" />
                    <div>
                       <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Expert Instructor</p>
                       <div className="flex text-amber-400 text-[10px]">
                         ★★★★★
                       </div>
                    </div>
                 </div>
                 <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-primary transition-colors">
                       <ArrowRight size={14} className="rotate-[-45deg]" />
                    </button>
                    <button className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors">
                       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                 </div>
              </div>

              {/* Stats Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 mb-6">
                 <div className="flex flex-col gap-1 text-xs text-slate-500 font-medium">
                    <div className="flex items-center gap-1.5">
                       <BookOpen size={14} className="text-slate-400" />
                       {Math.floor(Math.random() * 50) + 10} lessons
                    </div>
                    <div className="flex items-center gap-1.5">
                       <Clock size={14} className="text-slate-400" />
                       {Math.floor((path.total_duration || 180) / 60)} hrs {Math.floor(Math.random() * 50)} mins
                    </div>
                 </div>
                 
                 <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                       <img className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900 z-30" src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${path.id}1`} alt="" />
                       <img className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900 z-20" src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${path.id}2`} alt="" />
                       <img className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900 z-10" src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${path.id}3`} alt="" />
                    </div>
                    <div className="flex flex-col">
                       <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{(Math.random() * 5).toFixed(1)}k+</span>
                       <span className="text-[10px] text-slate-400">Enrolled</span>
                    </div>
                 </div>
              </div>
              
              <Link 
                  to={`/paths/${path.id}`}
                  className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white rounded-[1rem] font-medium text-sm transition-colors text-center mt-auto"
              >
                  Check Course
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LearningPaths;
