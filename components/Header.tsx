
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      setMobileMenuOpen(false);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-in-out px-6 md:px-12 py-6 
        ${isScrolled ? 'bg-white/80 backdrop-blur-xl py-4 border-b border-stone-100 shadow-sm' : 'bg-transparent'}`}
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="font-serif text-2xl tracking-tighter hover:opacity-70 transition-opacity"
        >
          AURA<span className="italic font-light opacity-50 text-sm align-top ml-1">STU</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-12">
          {menuItems.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="group relative text-[10px] uppercase tracking-[0.4em] font-bold text-stone-500 hover:text-stone-900 transition-colors"
            >
              <span className="inline-block transition-transform duration-500 group-hover:-translate-y-1">
                {item.label}
              </span>
              <span className="absolute bottom-[-6px] left-0 w-full h-[1px] bg-stone-900 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden flex flex-col space-y-2 focus:outline-none z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <motion.span 
            animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 10 : 0 }}
            className="w-8 h-px bg-stone-900" 
          />
          <motion.span 
            animate={{ opacity: mobileMenuOpen ? 0 : 1 }}
            className="w-8 h-px bg-stone-900" 
          />
          <motion.span 
            animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -10 : 0 }}
            className="w-8 h-px bg-stone-900" 
          />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-full h-screen bg-white/95 backdrop-blur-2xl flex flex-col items-center justify-center space-y-12 z-40"
          >
            {menuItems.map((item, idx) => (
              <motion.a 
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="font-serif text-4xl text-stone-900 hover:italic transition-all"
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </motion.a>
            ))}
            
            <div className="absolute bottom-12 flex space-x-8 text-[10px] uppercase tracking-widest text-stone-400">
              <a href="#">Instagram</a>
              <a href="#">Vimeo</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Header;
