import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ShoppingCart, TrendingUp, Users, ShieldCheck, Globe } from 'lucide-react';

const services = [
  {
    icon: MessageSquare,
    title: 'AI Customer Support',
    description: '24/7 instant responses that feel human. Handle inquiries, complaints, and FAQs autonomously.',
  },
  {
    icon: ShoppingCart,
    title: 'Abandoned Cart Recovery',
    description: 'Intelligently nudge customers to complete purchases with personalized incentives and reminders.',
  },
  {
    icon: TrendingUp,
    title: 'Smart Upselling',
    description: 'Analyze user behavior to recommend higher-value products at the perfect moment.',
  },
  {
    icon: Users,
    title: 'Hyper-Personalized Ads',
    description: 'Dynamically generate ad copy and creatives based on individual user preferences in real-time.',
  },
  {
    icon: ShieldCheck,
    title: 'Brand Safety Guardrails',
    description: 'Our AI adheres strictly to your brand voice and safety guidelines, ensuring consistent communication.',
  },
  {
    icon: Globe,
    title: 'Multilingual Support',
    description: 'Instantly communicate with customers in over 50 languages without hiring extra staff.',
  },
];

const Services: React.FC = () => {
  return (
    <section id="solutions" className="py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold font-serif mb-4"
          >
            Beyond Traditional <span className="text-gold-500">Automation</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Solyrix isn't just a chatbot. It's a comprehensive growth engine designed to maximize every customer interaction.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-50px" }} 
              transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-gold-500/50 transition-all duration-300 hover:bg-white/[0.07]"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <service.icon size={100} />
              </div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mb-6 shadow-lg shadow-gold-500/20 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="text-black w-6 h-6" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-400 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                  {service.description}
                </p>
              </div>
              
              {/* Glow effect on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-gold-500 to-transparent rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500 -z-10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;