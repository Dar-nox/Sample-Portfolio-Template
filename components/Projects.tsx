import React from 'react';
import { motion } from 'framer-motion';
import { SectionId, Project } from '../types';
import { ArrowUpRight, Github } from 'lucide-react';

const projects: Project[] = [
  {
    id: 1,
    title: "Ethereal Engine",
    category: "Game Development",
    description: "A custom 2D physics engine built with C++ and OpenGL. Features rigid body dynamics and collision resolution.",
    technologies: ["C++", "OpenGL", "Physics"],
    link: "#"
  },
  {
    id: 2,
    title: "Nexus Dashboard",
    category: "Web Application",
    description: "A high-performance data visualization dashboard for real-time analytics. Minimalist UI with complex state management.",
    technologies: ["React", "TypeScript", "D3.js"],
    link: "#"
  },
  {
    id: 3,
    title: "Void Drifter",
    category: "Interactive Media",
    description: "An atmospheric exploration game developed in Unity. Focuses on environmental storytelling and shader programming.",
    technologies: ["C#", "Unity", "HLSL"],
    link: "#"
  }
];

const Projects: React.FC = () => {
  return (
    <section id={SectionId.PROJECTS} className="py-32 bg-luxury-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">
              Selected <span className="text-royal-700 italic">Works</span>
            </h2>
            <div className="h-1 w-24 bg-royal-800" />
          </div>
          <p className="text-luxury-silver max-w-sm text-right hidden md:block">
            A showcase of technical rigor and creative problem solving.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[450px] bg-luxury-black border border-royal-900/20 hover:border-royal-600/50 transition-colors duration-500 overflow-hidden flex flex-col"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-royal-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Top content */}
              <div className="p-8 flex-1 relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-xs text-royal-500 font-bold tracking-widest uppercase border border-royal-900/30 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-luxury-silver group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </div>
                
                <h3 className="text-2xl font-serif text-white mb-4 group-hover:text-royal-500 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-luxury-silver/80 font-light leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Bottom content / Tech stack */}
              <div className="p-8 border-t border-white/5 bg-luxury-charcoal/20 relative z-10">
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map(tech => (
                    <span key={tech} className="text-xs text-luxury-silver font-mono">
                      // {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative line animation */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-royal-600 group-hover:w-full transition-all duration-700 ease-out" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;