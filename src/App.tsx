import { useState, useEffect } from 'react';
import Navigation from './components/Navigation' ;

import Hero from './components/Heros';
import  Projects  from './components/Projects';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { portfolioData } from './data/portfolioData';

function App() {
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['accueil', 'projets', 'services', 'compétences', 'parcours', 'contact'];
      const scrollY = window.pageYOffset;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollY >= offsetTop - 100 && scrollY < offsetTop + offsetHeight - 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <Navigation  activeSection={activeSection} setActiveSection={setActiveSection} />
      <Hero personalInfo={portfolioData.personalInfo} />
      <Projects projects={portfolioData.projects} />
      <Services services={portfolioData.services} />
      <Skills skills={portfolioData.skills} />
      <Experience experiences={portfolioData.experiences} />
      <Contact personalInfo={portfolioData.personalInfo} />
    </div>
  );
}

export default App;