import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Stats from './components/Stats';
import Footer from './components/Footer';
import InteractivePipeline from './components/InteractivePipeline';
import ComparisonSection from './components/ComparisonSection';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Integrations from './components/Integrations';
import FeatureBento from './components/FeatureBento';
import { motion, useScroll, useSpring } from 'framer-motion';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Global mouse tracking for subtle parallax effects across components
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="bg-royal-900 min-h-screen text-white selection:bg-gold-500 selection:text-black">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 to-gold-700 transform origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main className="relative z-10">
        <Hero mousePosition={mousePosition} />
        <Stats />
        <Integrations />
        <InteractivePipeline />
        <Services />
        <FeatureBento />
        <ComparisonSection />
        <Testimonials />
        <HowItWorks />
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
};

export default App;