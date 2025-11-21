import React, { useEffect } from 'react';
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
  
  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    // @ts-ignore
    if (!window.Lenis) return;

    // @ts-ignore
    const lenis = new window.Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false, // Keep false for native mobile feel, usually better for UX
      touchMultiplier: 2,
      wheelMultiplier: 1,
    });

    // Bind lenis to window for access in other components if needed
    // @ts-ignore
    window.lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      // @ts-ignore
      window.lenis = null;
    };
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
        <Hero />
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