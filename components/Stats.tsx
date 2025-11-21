import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Customer Interactions', value: '2M+' },
  { label: 'Revenue Recovered', value: '$500K+' },
  { label: 'Response Time', value: '< 0.5s' },
  { label: 'Client Retention', value: '99%' },
];

const Stats: React.FC = () => {
  return (
    <section className="py-10 border-y border-white/5 bg-royal-800/30 backdrop-blur-sm relative z-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col"
          >
            <span className="text-3xl md:text-4xl font-bold text-white mb-1 font-serif">{stat.value}</span>
            <span className="text-sm text-gold-500/80 uppercase tracking-wider font-medium">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;