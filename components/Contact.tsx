
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-6 md:px-24">
      <div className="flex flex-col md:flex-row md:items-start md:gap-32">
        {/* Contact Info */}
        <div className="w-full md:w-1/3 mb-16 md:mb-0">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="font-serif text-4xl md:text-6xl mb-12">Start your <br /><span className="italic">story</span> with us.</h2>
            <div className="space-y-8">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Location</span>
                <p className="text-lg">Studio Aura, Brooklyn NY</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Inquiries</span>
                <p className="text-lg">hello@aura-studio.co</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Connect</span>
                <div className="flex space-x-6 pt-2">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-stone-400 transition-colors uppercase text-[10px] tracking-widest font-bold">Instagram</a>
                  <a href="https://vimeo.com" target="_blank" rel="noopener noreferrer" className="hover:text-stone-400 transition-colors uppercase text-[10px] tracking-widest font-bold">Vimeo</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Contact Form */}
        <div className="w-full md:w-2/3 min-h-[400px]">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="space-y-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="relative group">
                    <input 
                      required
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full bg-transparent border-b border-stone-200 py-4 focus:outline-none focus:border-stone-900 transition-colors peer placeholder-transparent"
                      id="name"
                    />
                    <label htmlFor="name" className="absolute left-0 top-4 text-stone-400 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">
                      Your Name
                    </label>
                    <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-stone-900 group-focus-within:w-full transition-all duration-700" />
                  </div>
                  <div className="relative group">
                    <input 
                      required
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full bg-transparent border-b border-stone-200 py-4 focus:outline-none focus:border-stone-900 transition-colors peer placeholder-transparent"
                      id="email"
                    />
                    <label htmlFor="email" className="absolute left-0 top-4 text-stone-400 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">
                      Email Address
                    </label>
                    <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-stone-900 group-focus-within:w-full transition-all duration-700" />
                  </div>
                </div>

                <div className="relative group">
                  <textarea 
                    required
                    rows={4} 
                    placeholder="The Narrative You Wish to Tell" 
                    className="w-full bg-transparent border-b border-stone-200 py-4 focus:outline-none focus:border-stone-900 transition-colors peer placeholder-transparent resize-none"
                    id="message"
                  ></textarea>
                  <label htmlFor="message" className="absolute left-0 top-4 text-stone-400 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">
                    The Narrative You Wish to Tell
                  </label>
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-stone-900 group-focus-within:w-full transition-all duration-700" />
                </div>

                <button 
                  disabled={isLoading}
                  className="relative px-12 py-5 overflow-hidden group border border-stone-900 self-start disabled:opacity-50"
                >
                  <span className="relative z-10 text-xs uppercase tracking-widest transition-colors duration-500 group-hover:text-white">
                    {isLoading ? 'Sending...' : 'Send Message'}
                  </span>
                  {!isLoading && (
                    <div className="absolute inset-0 bg-stone-900 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col justify-center items-center text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full border border-stone-900 flex items-center justify-center mb-4">
                   <motion.div 
                     initial={{ scale: 0 }} 
                     animate={{ scale: 1 }} 
                     className="w-8 h-8 bg-stone-900 rounded-full"
                    />
                </div>
                <h3 className="font-serif text-4xl">Thank you.</h3>
                <p className="text-stone-500 font-light">Your message has been received. We will respond soon.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs uppercase tracking-widest underline underline-offset-4 mt-8"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Contact;
