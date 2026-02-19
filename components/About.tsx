import React from 'react';
import { motion } from 'framer-motion';
import { SectionId } from '../types';

const About: React.FC = () => {
  return (
    <section id={SectionId.ABOUT} className="py-32 bg-luxury-dark relative overflow-hidden">
      {/* Decorative Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent to-royal-900/50" />
      
      {/* Subtle background text */}
      <div className="absolute -left-20 top-40 text-[200px] font-bold text-white/10 font-serif opacity-5 select-none pointer-events-none rotate-90">
        ABOUT
      </div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* Visual / Image Placeholder */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group order-2 md:order-1"
        >
          <div className="absolute -inset-4 border border-royal-900/30 group-hover:border-royal-700/50 transition-colors duration-500" />
          <div className="absolute inset-0 bg-royal-900/5 translate-x-4 translate-y-4 -z-10" />
          
          <div className="aspect-[3/4] bg-luxury-gray relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 ease-out">
             <img 
               src="./conrad.jpg" 
               alt="Conrad Vergara" 
               className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-transparent to-transparent" />
             <div className="absolute bottom-8 left-8 right-8">
               <div className="w-12 h-[1px] bg-royal-500 mb-4" />
               <p className="text-white font-serif text-2xl italic leading-tight">
                 "Silence allows for the loudest thoughts."
               </p>
             </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-1 md:order-2"
        >
          <h2 className="text-xs font-bold text-royal-500 tracking-[0.3em] uppercase mb-6 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-royal-500"></span>
            Who I Am
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-[1.1]">
            Introverted Thinker. <br />
            <span className="text-luxury-silver italic">Collaborative Builder.</span>
          </h3>
          
          <div className="space-y-6 text-luxury-silver font-light leading-relaxed text-lg">
            <p>
              I am Conrad Arman Vergara, a Computer Science student at <span className="text-white font-medium">De La Salle Lipa</span> (2022-2026).
              While my nature is reserved, I channel my voice through code, logic, and precise engineering.
            </p>
            <p>
              I believe that introversion is a superpower in software engineering—it drives deep focus and thoughtful architecture. 
              However, I actively refine my social skills to ensure I am a strong, reliable asset to any team.
            </p>
            
            <div className="pt-8 grid grid-cols-2 gap-8 border-t border-luxury-gray/30 mt-8">
               <div>
                 <span className="block text-4xl font-serif text-white mb-1">2026</span>
                 <span className="text-xs text-royal-500 uppercase tracking-widest font-bold">Graduation</span>
               </div>
               <div>
                 <span className="block text-4xl font-serif text-white mb-1">DLSL</span>
                 <span className="text-xs text-royal-500 uppercase tracking-widest font-bold">Alma Mater</span>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;