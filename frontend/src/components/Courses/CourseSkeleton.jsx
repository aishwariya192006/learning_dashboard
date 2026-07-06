import React from 'react';

const CourseSkeleton = () => {
  return (
    <div className="group glass-card rounded-[32px] overflow-hidden flex flex-col h-[340px] relative border border-white/5 bg-slate-800/20 animate-pulse">
      {/* Top Image Section */}
      <div className="relative h-44 w-full bg-slate-700/30 overflow-hidden" />

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-1">
        <div className="h-3 w-1/3 bg-slate-700/40 rounded-full mb-4" />
        <div className="h-6 w-3/4 bg-slate-700/50 rounded-lg mb-2" />
        <div className="h-6 w-1/2 bg-slate-700/50 rounded-lg mb-6" />
        
        <div className="mt-auto space-y-3">
           <div className="flex justify-between">
              <div className="h-2 w-1/3 bg-slate-700/40 rounded-full" />
              <div className="h-2 w-8 bg-slate-700/40 rounded-full" />
           </div>
           <div className="w-full h-1.5 bg-slate-700/30 rounded-full overflow-hidden" />
        </div>
      </div>
    </div>
  );
};

export default CourseSkeleton;
