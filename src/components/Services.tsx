import { FaMobileAlt, FaCode, FaPencilRuler } from 'react-icons/fa';
import './Services.css';
import type { Service } from '../types';

const Services = ({ services }: { services: Service[] }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FaMobileAlt': return <FaMobileAlt />;
      case 'FaCode': return <FaCode />;
      case 'FaPencilRuler': return <FaPencilRuler />;
      default: return <FaCode />;
    }
  };

  return (
    <section id="services" className="section" style={{ background: '#f8fafc' }}>
      <div className="container">
        <h2 className="section-title">Mes Services</h2>
        <p className="section-subtitle">Ce que je peux apporter à votre projet</p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card card">
              <div className="service-icon">
                {getIcon(service.icon)}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="feature-item">
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Services;