
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import OpeningStatement from './components/OpeningStatement';
import StoryStrip from './components/StoryStrip';
import Services from './components/Services';
import SignatureWork from './components/SignatureWork';
import PortfolioSnap from './components/PortfolioSnap';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

const App: React.FC = () => {
  return (
    <div className="relative w-full overflow-x-hidden selection:bg-stone-200 selection:text-stone-800">
      <CustomCursor />
      <Header />
      
      <main>
        <section id="hero">
          <Hero />
        </section>

        <section id="opening" className="section-padding bg-stone-50/50">
          <OpeningStatement />
        </section>

        <section id="story-strip" className="py-24 overflow-hidden">
          <StoryStrip />
        </section>

        <section id="services">
          <Services />
        </section>

        <section id="work" className="bg-stone-50/50">
          <SignatureWork />
        </section>

        <section id="portfolio" className="bg-black text-white">
          <PortfolioSnap />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="contact" className="section-padding">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
