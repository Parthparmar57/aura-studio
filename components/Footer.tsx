
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-50 border-t border-stone-100 py-12 px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center text-stone-400 text-[10px] uppercase tracking-[0.2em]">
        <div className="mb-4 md:mb-0">
          © {new Date().getFullYear()} Aura Visual Studio. All Rights Reserved.
        </div>
        
        <div className="flex space-x-8">
          <a href="#" className="hover:text-stone-900 transition-colors">Privacy</a>
          <a href="#" className="hover:text-stone-900 transition-colors">Terms</a>
          <a href="#" className="hover:text-stone-900 transition-colors">Studio</a>
        </div>
        
        <div className="mt-4 md:mt-0 font-serif lowercase italic text-base normal-case tracking-normal">
          crafted with intention
        </div>
      </div>
    </footer>
  );
};

export default Footer;
