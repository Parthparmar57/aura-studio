
import React from 'react';
import { motion } from 'framer-motion';

const OpeningStatement: React.FC = () => {
  const sentence = "Every moment holds a story that deserves to be felt before it is seen.";
  const words = sentence.split(" ");

  return (
    <div className="container mx-auto px-6 md:px-12 text-center">
      <div className="max-w-4xl mx-auto">
        <motion.p 
          className="font-serif text-3xl md:text-5xl lg:text-6xl text-stone-800 leading-tight"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>
        
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
          className="h-px bg-stone-300 w-24 mx-auto mt-16"
        />
      </div>
    </div>
  );
};

export default OpeningStatement;
