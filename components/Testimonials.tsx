
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const current = TESTIMONIALS[currentIdx];

  return (
    <div className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-stone-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
        >
          <img 
            src={current.bgImageUrl} 
            alt="Atmosphere" 
            className="w-full h-full object-cover scale-110"
          />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <span className="text-stone-400 text-6xl md:text-8xl font-serif opacity-30 mb-8 block leading-none">“</span>
            <p className="font-serif text-2xl md:text-4xl text-white leading-relaxed mb-12 italic">
              {current.quote}
            </p>
            <div className="space-y-2">
              <h5 className="text-white text-lg uppercase tracking-widest">{current.author}</h5>
              <p className="text-stone-400 text-sm tracking-widest uppercase">{current.role}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-12 flex space-x-3">
        {TESTIMONIALS.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrentIdx(i)}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${i === currentIdx ? 'bg-white w-8' : 'bg-white/20'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
