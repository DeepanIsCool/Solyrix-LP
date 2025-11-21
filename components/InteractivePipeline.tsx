import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Brain, Send, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: ShoppingCart,
    title: "Trigger Event",
    subtitle: "Cart Abandoned",
    detail: "User ID #8922 leaves with 3 items ($450 value)",
    activeColor: "text-red-400",
    bgGradient: "from-red-500/20 to-transparent"
  },
  {
    id: 2,
    icon: Brain,
    title: "AI Analysis",
    subtitle: "Decision Engine",
    detail: "High LTV detected. Strategy: Urgency + Small Incentive.",
    activeColor: "text-gold-400",
    bgGradient: "from-gold-500/20 to-transparent"
  },
  {
    id: 3,
    icon: Send,
    title: "Engagement",
    subtitle: "Smart Outreach",
    detail: "Sent WhatsApp: 'Hey John, your items are selling out!'",
    activeColor: "text-blue-400",
    bgGradient: "from-blue-500/20 to-transparent"
  },
  {
    id: 4,
    icon: CheckCircle2,
    title: "Conversion",
    subtitle: "Sale Recovered",
    detail: "User returned. Purchase completed + Upsell item added.",
    activeColor: "text-green-400",
    bgGradient: "from-green-500/20 to-transparent"
  }
];

const InteractivePipeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="platform" className="py-24 bg-royal-900 relative overflow-hidden scroll-mt-20">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.05),transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold-500 font-bold tracking-widest text-xs uppercase"
          >
            Live Simulation
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-serif mt-2 mb-4 text-white"
          >
            The Anatomy of a <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-600">Sale</span>
          </motion.h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Watch how Solyrix autonomously detects, analyzes, and converts a lost opportunity in milliseconds.
          </p>
        </div>

        {/* Pipeline Visualization */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-royal-800 -translate-y-1/2 rounded-full overflow-hidden">
             <motion.div 
                className="h-full bg-gradient-to-r from-gold-600 to-gold-300"
                animate={{ 
                    left: `${(activeStep / (steps.length - 1)) * 100}%`,
                    right: `${100 - ((activeStep + 1) / (steps.length - 1)) * 100}%`
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
             />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const isActive = index === activeStep;
              const isPast = index < activeStep;

              return (
                <div key={step.id} className="relative group">
                  {/* Mobile Connector */}
                  {index !== steps.length - 1 && (
                    <div className="md:hidden absolute left-8 top-16 bottom-0 w-0.5 bg-royal-800 h-full">
                         <motion.div 
                            className="w-full bg-gold-500"
                            initial={{ height: "0%" }}
                            animate={{ height: isActive ? "100%" : isPast ? "100%" : "0%" }}
                            transition={{ duration: 1 }}
                         />
                    </div>
                  )}

                  <motion.div
                    layout
                    className={`relative z-10 p-6 rounded-2xl border transition-all duration-500 ${
                      isActive 
                        ? 'bg-royal-800 border-gold-500/50 shadow-[0_0_30px_rgba(245,158,11,0.15)]' 
                        : 'bg-royal-900/50 border-white/5'
                    }`}
                  >
                    {/* Glowing Background Pulse */}
                    {isActive && (
                        <div className={`absolute inset-0 bg-gradient-to-br ${step.bgGradient} rounded-2xl opacity-20 animate-pulse`} />
                    )}

                    <div className="flex items-start gap-4 md:flex-col md:items-center md:text-center">
                      <div className={`w-16 h-16 rounded-xl flex items-center justify-center border transition-colors duration-300 ${
                          isActive ? 'bg-royal-900 border-gold-500' : 'bg-royal-800 border-white/10'
                      }`}>
                        <step.icon className={`w-8 h-8 transition-colors duration-300 ${isActive ? step.activeColor : 'text-gray-500'}`} />
                      </div>
                      
                      <div>
                        <div className="flex items-center md:justify-center gap-2 mb-1">
                             <span className={`text-xs font-bold uppercase tracking-wider ${isActive ? 'text-gold-500' : 'text-gray-600'}`}>Step 0{step.id}</span>
                             {isActive && <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
                              </span>}
                        </div>
                        <h3 className={`text-lg font-bold mb-2 transition-colors ${isActive ? 'text-white' : 'text-gray-400'}`}>{step.title}</h3>
                        <p className="text-xs font-semibold text-gray-500 mb-2 uppercase">{step.subtitle}</p>
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: isActive ? 1 : 0.5, height: 'auto' }}
                            className="text-sm text-gray-300 leading-relaxed"
                        >
                           {step.detail}
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* Animated Flow Arrow for Desktop */}
                  {index !== steps.length - 1 && (
                    <div className="hidden md:flex absolute top-1/2 -right-4 -translate-y-1/2 z-20 items-center justify-center w-8 h-8">
                        <motion.div
                          animate={{ x: [0, 5, 0], opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                          className="filter drop-shadow-[0_0_5px_rgba(245,158,11,0.5)]"
                        >
                           <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-gold-500 border-b-[6px] border-b-transparent" />
                        </motion.div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Live Log Terminal */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-12 max-w-2xl mx-auto bg-black/80 rounded-lg border border-white/10 p-4 font-mono text-xs md:text-sm text-green-400 shadow-2xl overflow-hidden"
        >
            <div className="flex items-center gap-2 mb-2 border-b border-white/10 pb-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-gray-500 ml-2">solyrix_engine_v2.4.log</span>
            </div>
            <div className="flex flex-col gap-1 opacity-80">
                <div className={activeStep >= 0 ? 'block' : 'hidden'}>[10:42:01] <span className="text-blue-400">INFO</span>  User_Session_8922 disconnected. Cart_Value: $450.00</div>
                <div className={activeStep >= 1 ? 'block' : 'hidden'}>[10:42:01] <span className="text-gold-500">WARN</span>  High value cart detected. Triggering retention protocol.</div>
                <div className={activeStep >= 1 ? 'block' : 'hidden'}>[10:42:02] <span className="text-blue-400">INFO</span>  Analyzing user history... Loyal customer (Tier 2).</div>
                <div className={activeStep >= 2 ? 'block' : 'hidden'}>[10:42:02] <span className="text-purple-400">EXEC</span>  Generating personalized WhatsApp message. Template: 'Urgency_Friendly'.</div>
                <div className={activeStep >= 3 ? 'block' : 'hidden'}>[10:45:15] <span className="text-green-500">SUCCESS</span> Conversion event received. Revenue: $485.00 (Upsell accepted).</div>
                <div className={activeStep >= 3 ? 'animate-pulse block mt-2' : 'hidden'}>_ Waiting for next event...</div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractivePipeline;