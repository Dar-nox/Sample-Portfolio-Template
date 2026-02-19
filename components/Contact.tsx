import React from 'react';
import { motion } from 'framer-motion';
import { SectionId } from '../types';
import { Mail, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id={SectionId.CONTACT} className="py-32 bg-luxury-black relative overflow-hidden">
      {/* Background ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-royal-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-serif text-white mb-6">
            Let's <span className="text-royal-700 italic">Connect</span>
          </h2>
          <p className="text-luxury-silver text-lg font-light leading-relaxed max-w-2xl mx-auto">
            I am always open to discussing new projects, creative ideas, or opportunities 
            to be part of your vision.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row justify-center items-center gap-8"
        >
          <a 
            href="mailto:conrad@example.com" 
            className="group relative px-10 py-5 bg-transparent overflow-hidden"
          >
            <div className="absolute inset-0 border border-royal-800 group-hover:border-royal-500 transition-colors duration-300" />
            <div className="absolute inset-0 bg-royal-900/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10 flex items-center gap-3 text-white font-serif italic text-xl">
              <Mail className="w-5 h-5 text-royal-500" />
              conrad@example.com
            </span>
          </a>

          <div className="flex items-center gap-3 text-luxury-silver/50">
            <MapPin className="w-4 h-4" />
            <span className="uppercase tracking-widest text-xs">Lipa City, Batangas</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;