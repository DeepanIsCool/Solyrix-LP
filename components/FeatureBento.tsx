import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Globe, Code2, Zap } from 'lucide-react';

const FeatureBento: React.FC = () => {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
           <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
             Engineered for <span className="text-gold-500">Enterprise</span> Scale
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-6 h-auto md:h-[600px]">
          {/* Main Feature - Neural Core */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-2 row-span-1 bg-royal-900/50 rounded-3xl border border-white/10 p-8 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold-600/10 to-transparent opacity-50" />
            <div className="relative z-10">
              <div className="p-3 bg-royal-800 rounded-xl w-fit mb-4 border border-white/5">
                <Zap className="text-gold-500" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Proprietary Neural Core</h3>
              <p className="text-gray-400 max-w-md">
                Built on a custom-tuned LLM specifically trained for sales psychology and customer empathy. It doesn't just answer; it understands context and intent.
              </p>
            </div>
            {/* Abstract Visualization */}
            <div className="absolute right-0 bottom-0 w-1/2 h-full bg-gold-500/5 blur-3xl rounded-full transform translate-x-1/4 translate-y-1/4" />
            <div className="absolute right-10 bottom-10 flex gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
               <div className="h-16 w-2 bg-gold-500 rounded-full animate-pulse" style={{ animationDelay: '0s' }} />
               <div className="h-24 w-2 bg-gold-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
               <div className="h-12 w-2 bg-gold-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
               <div className="h-20 w-2 bg-gold-500 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
            </div>
          </motion.div>

          {/* Security */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-1 row-span-1 bg-royal-900/50 rounded-3xl border border-white/10 p-8 relative overflow-hidden"
          >
            <div className="p-3 bg-royal-800 rounded-xl w-fit mb-4 border border-white/5">
                <Lock className="text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Bank-Grade Security</h3>
            <p className="text-sm text-gray-400">SOC2 Type II Compliant. End-to-end encryption for all customer data.</p>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 border-4 border-blue-500/20 rounded-full" />
            <div className="absolute -right-2 -bottom-2 w-16 h-16 border-4 border-blue-500/20 rounded-full" />
          </motion.div>

          {/* Global Latency */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-1 row-span-1 bg-royal-900/50 rounded-3xl border border-white/10 p-8 relative overflow-hidden"
          >
             <div className="p-3 bg-royal-800 rounded-xl w-fit mb-4 border border-white/5">
                <Globe className="text-green-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Global Edge Network</h3>
            <p className="text-sm text-gray-400">Deployed across 35 regions for sub-50ms latency worldwide.</p>
            <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] opacity-5 bg-no-repeat bg-cover bg-center" />
          </motion.div>

          {/* API First */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-2 row-span-1 bg-royal-900/50 rounded-3xl border border-white/10 p-8 relative overflow-hidden flex items-center justify-between"
          >
            <div className="relative z-10 max-w-xs">
                <div className="p-3 bg-royal-800 rounded-xl w-fit mb-4 border border-white/5">
                    <Code2 className="text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2">API-First Architecture</h3>
                <p className="text-gray-400">
                    Seamlessly integrate with your existing stack. Webhooks, REST, and GraphQL support out of the box.
                </p>
            </div>
            {/* Fake Code Snippet */}
            <div className="hidden md:block bg-black/50 p-4 rounded-lg border border-white/10 font-mono text-xs text-gray-300 w-80 shadow-xl">
                <div className="flex gap-1.5 mb-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>
                <p><span className="text-purple-400">const</span> agent = <span className="text-blue-400">new</span> SolyrixClient();</p>
                <p className="pl-4"><span className="text-purple-400">await</span> agent.connect({'{'}</p>
                <p className="pl-8"><span className="text-gold-500">mode</span>: 'autonomous',</p>
                <p className="pl-8"><span className="text-gold-500">context</span>: userContext</p>
                <p className="pl-4">{'}'});</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default FeatureBento;