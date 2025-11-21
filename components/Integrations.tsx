import React from 'react';
import { motion } from 'framer-motion';

const logos = [
  { name: 'Salesforce', url: 'https://www.vectorlogo.zone/logos/salesforce/salesforce-ar21.svg' },
  { name: 'Shopify', url: 'https://www.vectorlogo.zone/logos/shopify/shopify-ar21.svg' },
  { name: 'HubSpot', url: 'https://www.vectorlogo.zone/logos/hubspot/hubspot-ar21.svg' },
  { name: 'Zendesk', url: 'https://www.vectorlogo.zone/logos/zendesk/zendesk-ar21.svg' },
  { name: 'Stripe', url: 'https://www.vectorlogo.zone/logos/stripe/stripe-ar21.svg' },
  { name: 'Slack', url: 'https://www.vectorlogo.zone/logos/slack/slack-ar21.svg' },
];

const Integrations: React.FC = () => {
  return (
    <div className="py-10 bg-black border-y border-white/5 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
      
      <div className="flex">
        <motion.div 
          className="flex gap-16 items-center pr-16"
          animate={{ x: "-50%" }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        >
          {[...logos, ...logos, ...logos].map((logo, i) => (
            <div key={i} className="flex items-center justify-center min-w-[150px] opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <img src={logo.url} alt={logo.name} className="h-8 object-contain invert brightness-0 hover:brightness-100 hover:invert-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Integrations;