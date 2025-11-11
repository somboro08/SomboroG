import './Skills.css';
import type { Skill } from '../types';

const Skills = ({ skills }: { skills: Skill[] }) => {
  return (
    <section id="compétences" className="section">
      <div className="container">
        <h2 className="section-title">Compétences</h2>
        <p className="section-subtitle">Mes domaines d'expertise technique</p>
        
        <div className="skills-container">
          {skills.map((skill: Skill, index: number) => (
            <div key={index} className="skill-item">
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Skills;