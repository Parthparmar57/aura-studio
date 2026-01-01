
import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const cursorX = useSpring(0, { damping: 20, stiffness: 200 });
  const cursorY = useSpring(0, { damping: 20, stiffness: 200 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' || 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON'
      );
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[10000] hidden md:block"
      style={{
        translateX: cursorX,
        translateY: cursorY,
        x: '-50%',
        y: '-50%',
      }}
    >
      {/* Outer Ring */}
      <motion.div
        animate={{
          scale: isPointer ? 1.5 : 1,
          borderColor: isPointer ? 'rgba(0,0,0,0.1)' : 'rgba(0,0,0,0.3)',
        }}
        className="absolute inset-0 border border-stone-800 rounded-full transition-colors duration-300"
      />
      {/* Inner Dot */}
      <motion.div
        animate={{
          scale: isPointer ? 0.5 : 1,
          backgroundColor: isPointer ? 'rgba(0,0,0,0.8)' : 'rgba(0,0,0,1)',
        }}
        className="absolute top-1/2 left-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 bg-stone-900 rounded-full"
      />
    </motion.div>
  );
};

export default CustomCursor;
