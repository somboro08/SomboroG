import './Experience.css';
import type { Experience as ExperienceType } from '../types';

const Experience = ({ experiences }: { experiences: ExperienceType[] }) => {
  return (
    <section id="parcours" className="section" style={{ background: '#f8fafc' }}>
      <div className="container">
        <h2 className="section-title">Parcours</h2>
        <p className="section-subtitle">Mon expérience professionnelle</p>
        
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content card">
                <div className="timeline-period">{exp.period}</div>
                <h3 className="timeline-role">{exp.role}</h3>
                <div className="timeline-company">{exp.company}</div>
                <p className="timeline-description">{exp.description}</p>
                <div className="timeline-technologies">
                  {exp.technologies.map((tech, idx: number) => (
                    <span key={idx} className="tech-chip">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Experience;