import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Clock, TrendingUp, Users } from 'lucide-react';

const ComparisonSection: React.FC = () => {
  const [interactionVolume, setInteractionVolume] = useState(5000);
  
  // Calculations
  const humanCost = interactionVolume * 2.5; // Assuming $2.50 per interaction
  const aiCost = interactionVolume * 0.15; // Assuming $0.15 per interaction
  const savings = humanCost - aiCost;

  return (
    <section id="enterprise" className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5 scroll-mt-20">
        {/* Decorative Background */}
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gold-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Comparison Charts */}
          <div>
             <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">
                Unmatched <span className="text-gold-500">Efficiency</span>
             </h2>
             <p className="text-gray-400 mb-10">
                Traditional support scales linearly with cost. Solyrix scales exponentially with zero added overhead.
             </p>

             {/* Chart 1: Response Time */}
             <div className="mb-10">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Average Response Time</span>
                    <span className="text-gold-500 font-bold">99.9% Faster</span>
                </div>
                
                {/* Human Bar */}
                <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Human Agent</span>
                        <span>~5 Hours</span>
                    </div>
                    <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "100%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5 }}
                            className="h-full bg-gray-600"
                        />
                    </div>
                </div>

                {/* AI Bar */}
                <div>
                    <div className="flex justify-between text-xs text-gold-500 mb-1">
                        <span className="font-bold">Solyrix AI</span>
                        <span className="font-bold">Instant (0.2s)</span>
                    </div>
                    <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden relative">
                         <div className="absolute inset-0 bg-gold-500/20 animate-pulse" />
                        <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "5%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="h-full bg-gold-500 shadow-[0_0_10px_#F59E0B]"
                        />
                    </div>
                </div>
             </div>

             {/* Feature Grid */}
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-royal-800/50 rounded-lg border border-white/5">
                    <Clock className="text-gold-500 mb-2" />
                    <h4 className="font-bold text-white">24/7 Uptime</h4>
                    <p className="text-xs text-gray-400">Never sleeps, no holidays</p>
                </div>
                <div className="p-4 bg-royal-800/50 rounded-lg border border-white/5">
                    <Users className="text-gold-500 mb-2" />
                    <h4 className="font-bold text-white">Infinite Scale</h4>
                    <p className="text-xs text-gray-400">1 to 1M users instantly</p>
                </div>
             </div>
          </div>

          {/* Right Column: ROI Calculator */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 to-royal-900 transform rotate-3 rounded-3xl -z-10" />
            
            <div className="bg-royal-800/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gold-500 rounded-lg text-black">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">ROI Calculator</h3>
                        <p className="text-xs text-gray-400">Estimate your monthly savings</p>
                    </div>
                </div>

                {/* Slider Input */}
                <div className="mb-8">
                    <div className="flex justify-between mb-4">
                        <label className="text-sm font-medium text-gray-300">Monthly Interactions</label>
                        <span className="text-gold-400 font-bold font-mono">{interactionVolume.toLocaleString()}</span>
                    </div>
                    
                    {/* The style for this input is handled in index.html for cross-browser consistency and premium look */}
                    <input 
                        type="range" 
                        min="1000" 
                        max="50000" 
                        step="1000"
                        value={interactionVolume}
                        onChange={(e) => setInteractionVolume(parseInt(e.target.value))}
                        className="w-full"
                    />
                    
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                        <span>1k</span>
                        <span>50k+</span>
                    </div>
                </div>

                {/* Results Display */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/5">
                        <span className="text-sm text-gray-400">Manual Cost</span>
                        <span className="text-lg font-mono text-gray-300">${humanCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center p-4 rounded-xl bg-gold-500/10 border border-gold-500/30">
                        <span className="text-sm text-gold-200">Solyrix Cost</span>
                        <span className="text-lg font-mono text-gold-400">${aiCost.toLocaleString()}</span>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-white/10">
                        <div className="flex flex-col items-center text-center">
                            <span className="text-sm text-gray-400 mb-1">Projected Monthly Savings</span>
                            <motion.span 
                                key={savings}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="text-4xl md:text-5xl font-bold text-white font-serif"
                            >
                                ${savings.toLocaleString()}
                            </motion.span>
                             <span className="text-xs text-green-400 mt-2 flex items-center gap-1">
                                <TrendingUp size={12} /> 94% Cost Reduction
                             </span>
                        </div>
                    </div>
                </div>

                <button className="w-full mt-8 py-4 bg-gold-500 hover:bg-gold-400 text-black font-bold rounded-xl transition-colors shadow-lg shadow-gold-500/20">
                    Start Saving Today
                </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;