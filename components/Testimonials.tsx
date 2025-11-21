import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Elena Rodriguez",
    role: "CTO",
    company: "Velure Fashion",
    quote: "Solyrix didn't just automate our support; it elevated our entire brand voice. The abandoned cart recovery rate jumped by 40% in the first month.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Head of Growth",
    company: "TechFlow Systems",
    quote: "The ROI calculator was spot on. We reduced our support costs by 85% while seeing customer satisfaction scores hit an all-time high.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    role: "Director of CX",
    company: "Global Retail Grp",
    quote: "Implementation was seamless. The AI understood our complex catalog within hours. It's like having a thousand top-tier sales agents working 24/7.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 4,
    name: "David Okonjo",
    role: "Founder",
    company: "Swift Logistics",
    quote: "The multilingual capabilities are game-changing. We expanded to three new regions without hiring a single local support agent.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 5,
    name: "Olivia Vance",
    role: "VP of Operations",
    company: "Nebula SaaS",
    quote: "We replaced our legacy chatbot with Solyrix. The difference in conversation quality is night and day. Our users actually say 'thank you' to the AI.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  }
];

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Check on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reviews" className="py-24 bg-royal-900 relative overflow-hidden border-t border-white/5 scroll-mt-20">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-royal-800 via-royal-900 to-black opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold font-serif mb-4">
            Trusted by <span className="text-gold-500">Industry Leaders</span>
          </h2>
          <p className="text-gray-400">See what enterprises are achieving with Solyrix.</p>
        </div>

        {/* Carousel Container */}
        <div className="relative h-[500px] md:h-[400px] flex items-center justify-center perspective-1000 overflow-hidden md:overflow-visible">
            {/* Navigation Buttons */}
            <button 
                onClick={prev}
                className="absolute left-0 md:left-0 z-30 p-3 rounded-full bg-white/5 hover:bg-gold-500 hover:text-black text-white transition-all border border-white/10 backdrop-blur-sm md:-translate-x-12"
            >
                <ChevronLeft />
            </button>
            <button 
                onClick={next}
                className="absolute right-0 md:right-0 z-30 p-3 rounded-full bg-white/5 hover:bg-gold-500 hover:text-black text-white transition-all border border-white/10 backdrop-blur-sm md:translate-x-12"
            >
                <ChevronRight />
            </button>

            {/* Cards */}
            {testimonials.map((testimonial, index) => {
                // Calculate relative distance for circular carousel
                let offset = index - activeIndex;
                const len = testimonials.length;
                
                // Handle wrapping for shortest distance
                if (offset > len / 2) offset -= len;
                if (offset < -len / 2) offset += len;

                const isActive = offset === 0;
                
                // Calculate stacking order and visual properties
                const zIndex = isActive ? 20 : 10 - Math.abs(offset);
                const opacity = isActive ? 1 : Math.abs(offset) <= 1 ? 0.5 : 0;
                const scale = isActive ? 1 : 0.85;
                
                // Percentage based positioning
                // Active card is centered (-50%). Neighbors are pushed left (-150%) or right (50%).
                // Spacing factor: how much gap between cards.
                const spacing = isMobile ? 110 : 70; 
                const translateX = `${(offset * spacing) - 50}%`;

                return (
                    <motion.div
                        key={testimonial.id}
                        className="absolute top-1/2 left-1/2 w-[85%] md:w-[600px] p-8 rounded-2xl bg-royal-800/90 border border-white/10 backdrop-blur-xl shadow-2xl origin-center"
                        initial={false}
                        animate={{
                            x: translateX,
                            y: '-50%',
                            scale: scale,
                            opacity: opacity,
                            zIndex: zIndex,
                            rotateY: isActive ? 0 : offset * -5, // Subtle rotation for depth
                            filter: isActive ? 'blur(0px)' : 'blur(2px)',
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 200,
                            damping: 25,
                            mass: 1
                        }}
                        style={{
                             // Force hard positioning to center, motion handles the offset translate
                             left: '50%',
                        }}
                    >
                         {/* For the active card, we add a glowing border effect */}
                         {isActive && (
                            <div className="absolute inset-0 rounded-2xl border border-gold-500/30 shadow-[0_0_30px_rgba(245,158,11,0.1)]" />
                         )}
                        
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="mb-6 relative">
                                <div className="absolute inset-0 bg-gold-500 blur-lg opacity-20 rounded-full" />
                                <img 
                                    src={testimonial.image} 
                                    alt={testimonial.name} 
                                    className="w-20 h-20 rounded-full border-2 border-gold-500/50 object-cover relative z-10"
                                />
                                <div className="absolute -bottom-2 -right-2 bg-royal-900 rounded-full p-1.5 border border-white/10 z-20">
                                    <Quote size={14} className="text-gold-500" />
                                </div>
                            </div>

                            <div className="flex gap-1 mb-6">
                                {[1,2,3,4,5].map(i => (
                                    <Star key={i} size={14} className="fill-gold-500 text-gold-500" />
                                ))}
                            </div>

                            <h3 className="text-xl md:text-2xl font-serif leading-relaxed mb-6 text-gray-200">
                                "{testimonial.quote}"
                            </h3>

                            <div className="border-t border-white/10 pt-4 w-full">
                                <h4 className="font-bold text-white">{testimonial.name}</h4>
                                <p className="text-sm text-gold-500">{testimonial.role}, {testimonial.company}</p>
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;