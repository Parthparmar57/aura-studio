
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1920',
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1920',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920',
];

const Hero: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen flex flex-col md:flex-row items-stretch overflow-hidden">
      {/* Left: Typography Statement */}
      <div className="w-full md:w-1/2 flex items-center px-6 md:px-20 pt-32 pb-12 md:py-0 z-10 bg-[#fcfbf9]/50 md:bg-transparent">
        <div className="max-w-lg">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs uppercase tracking-[0.4em] font-medium text-stone-400 block mb-8">
              Visual Narrative Studio
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-12">
              We capture the <br />
              <span className="italic">unspoken</span> rhythms of life.
            </h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="flex items-center space-x-4 text-stone-400"
            >
              <div className="w-12 h-px bg-stone-300" />
              <p className="text-sm font-light tracking-wide italic">Scroll to begin the journey</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Right: Auto-changing Visuals with Parallax */}
      <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-screen bg-stone-200 overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.98, filter: 'blur(5px)' }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <img 
                src={HERO_IMAGES[currentIdx]} 
                alt="Studio showcase" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        
        {/* Soft edge mask for non-traditional look */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#fcfbf9] via-transparent to-transparent pointer-events-none hidden md:block" />
      </div>
    </div>
  );
};

export default Hero;
