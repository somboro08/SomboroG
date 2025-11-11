import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navigation.css';

const Navigation = ({ activeSection, setActiveSection }: { activeSection: string, setActiveSection: (section: string) => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['accueil', 'projets', 'services', 'compétences', 'parcours', 'contact'];

  return (
    <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-content">
          <div className="logo">
            <span>Somboro</span>
          </div>
          
          <div className={`nav-items ${isMenuOpen ? 'active' : ''}`}>
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`nav-item ${activeSection === item ? 'active' : ''}`}
                onClick={() => {
                  setActiveSection(item);
                  setIsMenuOpen(false);
                }}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </div>

          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

    </nav>
  );
};

export default Navigation;