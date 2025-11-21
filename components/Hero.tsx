import React, { useState, useEffect } from 'react';
import Scene3D from './Scene3D';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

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
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* 3D Background */}
      <Scene3D mousePosition={mousePosition} />

      {/* Gradient overlay to blend 3D scene with background */}
      <div className="absolute inset-0 bg-gradient-to-b from-royal-900/10 via-transparent to-royal-900 pointer-events-none z-0" />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-[0_0_15px_rgba(245,158,11,0.1)]"
        >
          <Zap className="w-4 h-4 text-gold-400" />
          <span className="text-xs font-semibold tracking-widest uppercase text-gray-300">
            AI-Powered Enterprise Growth
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight font-serif text-white mb-8 drop-shadow-2xl leading-[1.1] py-4 px-4"
        >
          Turn Every Interaction<br className="hidden md:block" />
          Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-500 to-gold-700">Revenue.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl text-lg md:text-xl text-gray-400 mb-10 leading-relaxed"
        >
          The first autonomous AI workforce dedicated to customer success. 
          Recover carts, solve tickets, and upsell in real-time—without human intervention.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 w-full justify-center"
        >
          <button className="group relative px-8 py-4 bg-gold-500 text-black text-lg font-bold rounded-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(245,158,11,0.4)]">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative flex items-center gap-2">
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </span>
          </button>
          
          <button className="px-8 py-4 bg-transparent border border-white/20 text-white text-lg font-medium rounded-lg hover:bg-white/5 hover:border-gold-500/30 transition-colors backdrop-blur-sm">
            View Demo
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;