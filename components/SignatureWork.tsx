
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROJECTS } from '../constants';

const SignatureWork: React.FC = () => {
  return (
    <div className="py-24 md:py-48 px-6 md:px-12 max-w-screen-2xl mx-auto">
      <div className="mb-24 md:mb-48 flex flex-col items-center">
        <span className="text-[10px] uppercase tracking-[0.5em] text-stone-400 mb-8">Selected works</span>
        <h2 className="font-serif text-4xl md:text-6xl text-center italic">Signature Narratives</h2>
      </div>

      <div className="space-y-32 md:space-y-64">
        {PROJECTS.map((project, idx) => (
          <SignatureProject key={project.id} project={project} idx={idx} />
        ))}
      </div>
    </div>
  );
};

const SignatureProject: React.FC<{ project: any, idx: number }> = ({ project, idx }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <motion.div 
      ref={containerRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center md:gap-24`}
    >
      {/* Image Wrapper */}
      <div className="w-full md:w-3/5 overflow-hidden group bg-stone-100 relative">
        <div className="aspect-[4/5] md:aspect-[16/10] overflow-hidden relative">
          <motion.img 
            style={{ y: imgY }}
            src={project.imageUrl} 
            alt={project.title} 
            className="absolute inset-0 w-full h-[120%] -top-[10%] object-cover filter blur-[2px] scale-110 group-hover:blur-0 group-hover:scale-100 transition-all duration-1000"
          />
        </div>
      </div>

      {/* Text Side */}
      <div className="w-full md:w-2/5 mt-12 md:mt-0 flex flex-col justify-center">
        <span className="text-[10px] uppercase tracking-widest text-stone-400 mb-4">{project.category}</span>
        <h3 className="font-serif text-3xl md:text-5xl mb-6">{project.title}</h3>
        <p className="text-stone-500 font-light leading-relaxed mb-8 max-w-sm">
          {project.description}
        </p>
        <a href="#" className="group flex items-center space-x-4 text-xs uppercase tracking-widest font-semibold hover:text-stone-900 transition-colors">
          <span>View Narrative</span>
          <div className="w-8 h-[1px] bg-stone-300 group-hover:w-16 transition-all duration-500 origin-left" />
        </a>
      </div>
    </motion.div>
  );
};

export default SignatureWork;
