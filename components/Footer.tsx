import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-luxury-black py-12 border-t border-royal-900/20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h4 className="font-serif text-2xl text-white mb-2">CAV.</h4>
          <p className="text-luxury-silver text-sm">© {new Date().getFullYear()} Conrad Arman Vergara.</p>
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-luxury-silver hover:text-royal-500 transition-colors"><Github className="w-5 h-5" /></a>
          <a href="#" className="text-luxury-silver hover:text-royal-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
          <a href="#" className="text-luxury-silver hover:text-royal-500 transition-colors"><Mail className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;