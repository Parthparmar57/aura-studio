
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const STRIP_IMAGES = [
  'https://picsum.photos/id/1026/800/1000',
  'https://picsum.photos/id/1027/800/1000',
  'https://picsum.photos/id/1028/800/1000',
  'https://picsum.photos/id/1029/800/1000',
  'https://picsum.photos/id/1031/800/1000',
  'https://picsum.photos/id/1032/800/1000',
];

const StoryStrip: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <div ref={targetRef} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex space-x-12 px-12 md:px-24">
          {STRIP_IMAGES.map((src, i) => (
            <motion.div 
              key={i} 
              className="relative flex-shrink-0 w-[300px] md:w-[450px] aspect-[3/4] overflow-hidden group"
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <img 
                src={src} 
                alt={`Film frame ${i}`} 
                className="w-full h-full object-cover transition-all duration-1000 group-hover:grayscale-0 grayscale-[50%] scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 left-4 text-[10px] uppercase tracking-widest text-white/50 opacity-0 group-hover:opacity-100 transition-opacity">
                Frame {i + 1} // Aura Studio
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Background guide text */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none opacity-20">
        <span className="text-[10px] tracking-[0.6em] uppercase mb-2">The Visual Narrative</span>
        <div className="w-px h-12 bg-stone-900" />
      </div>
    </div>
  );
};

export default StoryStrip;
