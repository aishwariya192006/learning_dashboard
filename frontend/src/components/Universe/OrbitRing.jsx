import React from 'react';
import { motion } from 'framer-motion';

const OrbitRing = ({ progress, size = 100, color = "#6366f1", thickness = 4 }) => {
  const radius = (size - thickness) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ width: size, height: size }}>
      {/* Background Track */}
      <svg className="w-full h-full -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth={thickness}
          fill="transparent"
        />
        {/* Progress Fill */}
        <motion.circle
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={thickness}
          fill="transparent"
          strokeDasharray={circumference}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
      </svg>
      {/* Orbiting Dot (only if > 0 progress) */}
      {progress > 0 && (
        <motion.div
           className="absolute top-0 left-0 w-full h-full"
           animate={{ rotate: 360 }}
           transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        >
            <div 
              className="absolute rounded-full shadow-[0_0_10px_currentColor]" 
              style={{ 
                top: thickness/2*-1, 
                left: '50%', 
                transform: 'translate(-50%, -50%)',
                width: thickness * 1.5,
                height: thickness * 1.5,
                backgroundColor: color,
                color: color
              }} 
            />
        </motion.div>
      )}
    </div>
  );
};

export default OrbitRing;
