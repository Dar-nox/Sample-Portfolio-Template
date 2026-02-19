import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { SectionId } from './types';

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.HERO);

  // Handle scroll spy to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        SectionId.HERO,
        SectionId.ABOUT,
        SectionId.SKILLS,
        SectionId.PROJECTS,
        SectionId.CONTACT
      ];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // We set the active section if the top of the section is somewhat near the top of the viewport
          // Using 0.3 (30%) of viewport height as threshold to trigger the change earlier as users read
          if (rect.top <= window.innerHeight * 0.3) {
            setActiveSection(section);
          }
        }
      }

      // Check if we are at the bottom of the page to ensure Contact is active
      if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 50) {
        setActiveSection(SectionId.CONTACT);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      // State will be updated by the scroll listener, but we set it here for immediate responsiveness
      setActiveSection(id);
    }
  };

  return (
    <div className="bg-luxury-black min-h-screen text-white selection:bg-royal-800 selection:text-white overflow-x-hidden">
      <Navigation activeSection={activeSection} scrollToSection={scrollToSection} />
      
      <main>
        <Hero scrollToSection={scrollToSection} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;