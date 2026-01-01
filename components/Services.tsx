
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="flex flex-col">
      {SERVICES.map((service, idx) => (
        <ServiceBlock key={service.id} service={service} index={idx} />
      ))}
    </div>
  );
};

const ServiceBlock: React.FC<{ service: any, index: number }> = ({ service, index }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  // Parallax transform for the background image
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <motion.div 
      ref={targetRef}
      className="relative h-[80vh] md:h-[90vh] w-full flex items-center overflow-hidden cursor-pointer group"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2 }}
    >
      {/* Background Image Container with Parallax */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-[130%] -top-[15%] scale-110 grayscale-[30%] group-hover:grayscale-0 group-hover:scale-100 transition-all duration-[1.5s] ease-out"
      >
        <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-700" />
      </motion.div>

      {/* Content Container */}
      <div className="relative container mx-auto px-6 md:px-24 flex items-center justify-between pointer-events-none">
        <div className="max-w-xl">
          <motion.h3 
            className="font-serif text-5xl md:text-8xl text-white mb-6 translate-x-[-20px] group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100"
          >
            {service.title}
          </motion.h3>
          <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-sm translate-y-[20px] group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-200">
            {service.description}
          </p>
        </div>
        
        <div className="hidden md:block">
          <motion.span 
            className="font-serif text-[12vw] text-white/5 opacity-10 group-hover:opacity-30 transition-opacity duration-700"
          >
            0{index + 1}
          </motion.span>
        </div>
      </div>

      {/* Hover Line reveal */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white/20">
        <div className="h-full bg-white w-full scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-1000" />
      </div>
    </motion.div>
  );
};

export default Services;
