import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaDribbble, FaDownload, FaArrowRight, FaCode, FaMobile, FaPaintBrush } from 'react-icons/fa';
import './Heros.css';
import type { PersonalInfo } from '../types';

const Hero = ({ personalInfo }: { personalInfo: PersonalInfo }) => {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  const words = ['Développeur Full Stack', 'UI/UX Designer', 'Créatif Passionné', 'Problem Solver'];

  useEffect(() => {
    const tick = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      setDisplayText(
        isDeleting 
          ? fullText.substring(0, displayText.length - 1)
          : fullText.substring(0, displayText.length + 1)
      );

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(tick, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, words]);

  const stats = [
    { number: '50+', label: 'Projets Réalisés' },
    { number: '3+', label: 'Années d\'Expérience' },
    { number: '98%', label: 'Clients Satisfaits' },
    { number: '24/7', label: 'Support Disponible' }
  ];

  const services = [
    { icon: <FaCode />, name: 'Développement Web', color: '#3B82F6' },
    { icon: <FaMobile />, name: 'Apps Mobile', color: '#10B981' },
    { icon: <FaPaintBrush />, name: 'UI/UX Design', color: '#8B5CF6' }
  ];

  return (
    <section id="accueil" className="hero">
      {/* Background animé */}
      <div className="hero-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>

      <div className="container">
        <div className="hero-content">
          {/* Colonne texte */}
          <div className="hero-text">
            <div className="hero-badge">
              <span>🚀 Disponible pour de nouveaux projets</span>
            </div>

            <h1 className="hero-greeting">
              Bonjour, je suis <span className="highlight">{personalInfo.name}</span>
            </h1>

            <div className="typing-container">
              <h2 className="hero-title">
                <span className="static-text">Je suis </span>
                <span className="typing-text">{displayText}</span>
                <span className="cursor">|</span>
              </h2>
            </div>

            <p className="hero-description">
              {personalInfo.description}
            </p>

            {/* Boutons d'action */}
            <div className="hero-buttons">
              <a href="#projets" className="btn btn-primary">
                <span>Voir mes projets</span>
                <FaArrowRight />
              </a>
              <button className="btn btn-secondary">
                <FaDownload />
                <span>Télécharger CV</span>
              </button>
            </div>

            {/* Statistiques */}
            <div className="hero-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Services rapides */}
            <div className="services-preview">
              <h3>Ce que je fais</h3>
              <div className="services-grid">
                {services.map((service, index) => (
                  <div key={index} className="service-preview">
                    <div 
                      className="service-icon"
                      style={{ backgroundColor: `${service.color}15`, color: service.color }}
                    >
                      {service.icon}
                    </div>
                    <span>{service.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Colonne image */}
          <div className="hero-visual">
            <div className="avatar-container">
              <div className="avatar-frame">
                <img 
                  src={personalInfo.avatar} 
                  alt={personalInfo.name}
                  className="avatar"
                />
                <div className="avatar-glow"></div>
              </div>
              
              {/* Badges flottants */}
              <div className="floating-badge experience">
                <div className="badge-content">
                  <span className="badge-number">3+</span>
                  <span className="badge-text">Ans Exp</span>
                </div>
              </div>
              
              <div className="floating-badge projects">
                <div className="badge-content">
                  <span className="badge-number">50+</span>
                  <span className="badge-text">Projets</span>
                </div>
              </div>
              
              <div className="floating-badge clients">
                <div className="badge-content">
                  <span className="badge-number">98%</span>
                  <span className="badge-text">Satisfaction</span>
                </div>
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div className="social-links-vertical">
              <a href={personalInfo.social.github} className="social-link">
                <FaGithub />
              </a>
              <a href={personalInfo.social.linkedin} className="social-link">
                <FaLinkedin />
              </a>
              <a href={personalInfo.social.twitter} className="social-link">
                <FaTwitter />
              </a>
              <a href={personalInfo.social.dribbble} className="social-link">
                <FaDribbble />
              </a>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;