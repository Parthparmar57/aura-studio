
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const PORTFOLIO_SHOTS = [
  { id: 1, title: 'Ephemeral Echo', url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1920' },
  { id: 2, title: 'Nocturnal Drift', url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1920' },
  { id: 3, title: 'Solar Flare', url: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=1920' },
];

const PortfolioSnap: React.FC = () => {
  return (
    <div className="relative">
      {PORTFOLIO_SHOTS.map((shot, idx) => (
        <PortfolioItem key={shot.id} shot={shot} index={idx} total={PORTFOLIO_SHOTS.length} />
      ))}
    </div>
  );
};

const PortfolioItem: React.FC<{ shot: any, index: number, total: number }> = ({ shot, index, total }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

  return (
    <div ref={containerRef} className="relative h-[150vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div 
          style={{ scale, opacity }} 
          className="relative w-full h-full"
        >
          <img 
            src={shot.url} 
            alt={shot.title} 
            className="w-full h-full object-cover grayscale-[40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
          
          <div className="absolute bottom-12 left-12 md:bottom-24 md:left-24 z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="flex items-end space-x-6"
            >
              <span className="text-white/20 font-serif text-6xl md:text-9xl leading-none italic">0{shot.id}</span>
              <div className="pb-2 md:pb-6">
                <h4 className="text-white text-3xl md:text-5xl font-serif tracking-tight mb-2">{shot.title}</h4>
                <div className="h-px bg-white/30 w-full" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Cinematic chapter lines */}
        <div className="absolute top-12 left-12 hidden md:block">
           <span className="text-[10px] text-white/40 uppercase tracking-[0.5em]">Narrative Fragment {index + 1}</span>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSnap;
