import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { SectionId } from '../types';

interface HeroProps {
  scrollToSection: (id: SectionId) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  // Mouse follow effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width;
    const y = (clientY - top) / height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const backgroundX = useTransform(x, [0, 1], ['-10%', '10%']);
  const backgroundY = useTransform(y, [0, 1], ['-10%', '10%']);

  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 300], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Typewriter Effect Logic
  const phrases = [
    "Crafting digital experiences with code and silence.",
    "Architecting elegant solutions for complex problems.",
    "Translating logic into sophisticated reality.",
    "Pursuing perfection in every line of code."
  ];
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    
    const type = () => {
      setText(prev => {
        if (isDeleting) {
          return currentPhrase.substring(0, prev.length - 1);
        } else {
          return currentPhrase.substring(0, prev.length + 1);
        }
      });
    };

    let tick: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === currentPhrase) {
      // Finished typing, wait 5 seconds then start deleting
      tick = setTimeout(() => setIsDeleting(true), 5000);
    } else if (isDeleting && text === '') {
      // Finished deleting, move to next phrase
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      // Typing or deleting characters
      const speed = isDeleting ? 30 : 50;
      tick = setTimeout(type, speed);
    }

    return () => clearTimeout(tick);
  }, [text, isDeleting, phraseIndex]);

  return (
    <section 
      id={SectionId.HERO} 
      className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-luxury-black"
      onMouseMove={handleMouseMove}
      ref={ref}
    >
      
      {/* Dynamic Background */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{ x: backgroundX, y: backgroundY }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-royal-900/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-royal-800/10 rounded-full blur-[100px]" />
      </motion.div>
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] z-0 pointer-events-none" />

      <motion.div 
        className="z-10 text-center px-6 max-w-6xl"
        style={{ y: textY, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="h-[1px] w-12 bg-royal-600/50" />
          <p className="text-royal-500 tracking-[0.4em] text-xs md:text-sm uppercase font-medium">
            Portfolio 2026
          </p>
          <div className="h-[1px] w-12 bg-royal-600/50" />
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl md:text-9xl font-serif font-bold text-white mb-6 tracking-tighter leading-none"
        >
          Conrad <span className="text-royal-700/80 italic font-light">Arman</span>
          <br />
          Vergara
        </motion.h1>

        <div className="h-20 flex items-center justify-center">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-luxury-silver text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed mix-blend-difference"
          >
            {text}
            <span className="animate-pulse text-royal-500">|</span>
          </motion.p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
      >
        <button 
          onClick={() => scrollToSection(SectionId.ABOUT)}
          className="group flex flex-col items-center gap-3 text-luxury-silver hover:text-white transition-colors cursor-pointer"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] opacity-50 group-hover:opacity-100 transition-opacity duration-500">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-royal-600 to-transparent relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-rain" />
          </div>
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;