import React from 'react';
import { motion } from 'framer-motion';
import { SectionId, Skill } from '../types';
import { Code2, Terminal, Layers } from 'lucide-react';

const skills: Skill[] = [
  { name: 'C++', level: 85, category: 'Language' },
  { name: 'C# (Unity)', level: 80, category: 'Tool' },
  { name: 'Python', level: 90, category: 'Language' },
  { name: 'React', level: 75, category: 'Framework' },
  { name: 'HTML / CSS', level: 95, category: 'Language' },
  { name: 'TypeScript', level: 70, category: 'Language' },
];

const Skills: React.FC = () => {
  return (
    <section id={SectionId.SKILLS} className="py-32 bg-luxury-black relative">
       <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">
              Technical <span className="text-royal-700 italic">Arsenal</span>
            </h2>
            <p className="text-luxury-silver max-w-xl font-light">
              Precision tools for complex problems.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group p-8 bg-luxury-charcoal/30 border border-luxury-gray/50 hover:border-royal-800 transition-all duration-500 relative overflow-hidden hover:bg-luxury-charcoal/50"
            >
              {/* Animated Corner accent */}
              <div className="absolute top-0 right-0 w-0 h-[2px] bg-royal-600 group-hover:w-full transition-all duration-700 ease-out" />
              <div className="absolute top-0 right-0 h-0 w-[2px] bg-royal-600 group-hover:h-full transition-all duration-700 ease-out" />

              <div className="flex items-center justify-between mb-6">
                 <div className="p-3 bg-luxury-black rounded border border-white/5 group-hover:border-royal-900/50 transition-colors">
                    {skill.category === 'Language' && <Code2 className="w-5 h-5 text-white" />}
                    {skill.category === 'Framework' && <Layers className="w-5 h-5 text-white" />}
                    {skill.category === 'Tool' && <Terminal className="w-5 h-5 text-white" />}
                 </div>
                 <span className="text-[10px] font-bold text-royal-500/80 uppercase tracking-[0.2em]">{skill.category}</span>
              </div>

              <h3 className="text-2xl font-serif text-white group-hover:translate-x-1 transition-transform duration-300">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
       </div>
    </section>
  );
};

export default Skills;