import React, { useMemo } from 'react';

const SpaceBackground = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.8 + 0.2,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#02040a]">
      {/* Deep Space Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-[#02040a] to-[#02040a]" />
      
      {/* Nebulas */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px]" />
      <div className="absolute top-[40%] right-[40%] w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[100px]" />

      {/* Stars */}
      <div className="absolute inset-0">
        {stars.map((star) => (
           <div
             key={star.id}
             className="absolute rounded-full bg-white animate-pulse"
             style={{
               left: `${star.x}%`,
               top: `${star.y}%`,
               width: star.size,
               height: star.size,
               opacity: star.opacity,
               animationDuration: `${star.duration}s`,
               animationDelay: `${star.delay}s`,
               boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,0.8)`
             }}
           />
        ))}
      </div>
    </div>
  );
};

export default SpaceBackground;
