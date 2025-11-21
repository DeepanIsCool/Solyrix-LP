import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MessageSquare, User, ArrowRight } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  return (
    <section className="py-24 relative bg-black overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-t from-royal-900 to-transparent opacity-50 pointer-events-none" />
      <div className="absolute -left-20 bottom-20 w-64 h-64 bg-gold-500/5 rounded-full blur-[80px]" />
      <div className="absolute -right-20 top-20 w-64 h-64 bg-royal-700/20 rounded-full blur-[80px]" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="bg-royal-800/30 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-white">
              Ready to <span className="text-gold-500">Transform</span> Your Enterprise?
            </h2>
            <p className="text-gray-400">
              Get a custom demo of Solyrix tailored to your business needs.
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Input */}
              <div className="relative group">
                <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${focusedField === 'name' ? 'text-gold-500' : 'text-gray-500'}`}>
                  <User size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Full Name"
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-royal-900/50 border border-white/10 rounded-xl py-4 pl-11 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 focus:bg-royal-900 transition-all duration-300"
                />
                {/* Animated Bottom Border */}
                <div className={`absolute bottom-0 left-0 h-[1px] bg-gold-500 transition-all duration-500 ${focusedField === 'name' ? 'w-full' : 'w-0'}`} />
              </div>

              {/* Email Input */}
              <div className="relative group">
                <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${focusedField === 'email' ? 'text-gold-500' : 'text-gray-500'}`}>
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  placeholder="Work Email"
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-royal-900/50 border border-white/10 rounded-xl py-4 pl-11 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 focus:bg-royal-900 transition-all duration-300"
                />
                 <div className={`absolute bottom-0 left-0 h-[1px] bg-gold-500 transition-all duration-500 ${focusedField === 'email' ? 'w-full' : 'w-0'}`} />
              </div>
            </div>

            {/* Message Input */}
            <div className="relative group">
              <div className={`absolute top-4 left-0 pl-4 pointer-events-none transition-colors ${focusedField === 'message' ? 'text-gold-500' : 'text-gray-500'}`}>
                <MessageSquare size={18} />
              </div>
              <textarea
                rows={4}
                placeholder="Tell us about your use case..."
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
                className="w-full bg-royal-900/50 border border-white/10 rounded-xl py-4 pl-11 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 focus:bg-royal-900 transition-all duration-300 resize-none"
              />
               <div className={`absolute bottom-0 left-0 h-[1px] bg-gold-500 transition-all duration-500 ${focusedField === 'message' ? 'w-full' : 'w-0'}`} />
            </div>

            <div className="flex justify-end mt-4">
              <button className="group relative px-8 py-4 bg-gold-500 hover:bg-gold-400 text-black font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] flex items-center gap-2 overflow-hidden">
                 <span className="relative z-10">Send Inquiry</span>
                 <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                 
                 {/* Shine Effect */}
                 <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;