import React, { useEffect, useState } from 'react';
import { animate } from 'framer-motion';

const AnimatedCounter = ({ from = 0, to, duration = 1.5, className = '' }) => {
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (typeof to !== 'number') return;
    const controls = animate(from, to, {
      duration,
      onUpdate(value) {
        setValue(Math.round(value));
      },
    });
    return () => controls.stop();
  }, [from, to, duration]);

  return <span className={className}>{value}</span>;
};

export default AnimatedCounter;
