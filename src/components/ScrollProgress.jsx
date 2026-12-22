import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress-bar"
      style={{
        width: '100%',
        scaleX: smoothProgress,
        transformOrigin: '0% 50%',
      }}
      role="presentation"
      aria-hidden="true"
    />
  );
};

export default ScrollProgress;
