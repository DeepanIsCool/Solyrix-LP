import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ArrowRight, MessageCircle, Database } from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-[#080808] relative overflow-hidden">
      {/* Decorational Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4">The Intelligence <span className="text-gold-500">Core</span></h2>
          <p className="text-gray-400">Seamless integration into your existing workflows.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Step 1 */}
          <div className="relative text-center group">
            <div className="w-20 h-20 mx-auto bg-royal-800 border border-gold-500/30 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(245,158,11,0.1)] group-hover:shadow-[0_0_50px_rgba(245,158,11,0.3)] transition-shadow duration-500">
              <Database className="text-gold-500 w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">1. Data Ingestion</h3>
            <p className="text-sm text-gray-400 px-4">Solyrix connects to your CRM and knowledge base to understand your product and customers deeply.</p>
            
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-10 left-1/2 w-full h-[2px] bg-gradient-to-r from-gold-500/50 to-transparent -z-10" />
          </div>

          {/* Step 2 (Central Processing) */}
          <div className="relative text-center">
            <motion.div 
              animate={{ 
                boxShadow: ["0 0 0px rgba(245,158,11,0)", "0 0 40px rgba(245,158,11,0.3)", "0 0 0px rgba(245,158,11,0)"] 
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-24 h-24 mx-auto bg-gradient-to-br from-gold-600 to-royal-900 rounded-2xl rotate-45 flex items-center justify-center mb-8 border border-gold-400"
            >
              <div className="-rotate-45">
                <Cpu className="text-white w-10 h-10" />
              </div>
            </motion.div>
            <h3 className="text-xl font-bold mb-2 text-gold-400">2. AI Processing</h3>
            <p className="text-sm text-gray-400 px-4">Our neural engine analyzes intent, sentiment, and context to generate the perfect response or action.</p>
             {/* Connector Line (Desktop) */}
             <div className="hidden md:block absolute top-10 left-1/2 w-full h-[2px] bg-gradient-to-r from-gold-500/50 to-transparent -z-10" />
          </div>

          {/* Step 3 */}
          <div className="relative text-center group">
            <div className="w-20 h-20 mx-auto bg-royal-800 border border-gold-500/30 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(245,158,11,0.1)] group-hover:shadow-[0_0_50px_rgba(245,158,11,0.3)] transition-shadow duration-500">
              <MessageCircle className="text-gold-500 w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">3. Engagement</h3>
            <p className="text-sm text-gray-400 px-4">The AI executes the interaction across email, chat, or SMS, driving conversion and satisfaction.</p>
          </div>
        </div>

        {/* Animated Flow Line SVG */}
        <div className="mt-16 w-full flex justify-center">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "200px" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-1 bg-gold-500 rounded-full"
            />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;