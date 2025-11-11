import { useState } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';
import type { Project } from '../types';

const Projects = ({ projects }: { projects: Project[] }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projets" className="section">
      <div className="container">
        <h2 className="section-title">Mes Projets</h2>
        <p className="section-subtitle">Une sélection de mes réalisations récentes</p>
        
        <div className="projects-grid">
          {projects.map((project: Project) => (
            <div key={project.id} className="project-card card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <button 
                    className="btn btn-primary"
                    onClick={() => setSelectedProject(project)}
                  >
                    Voir les détails
                  </button>
                </div>
              </div>
              <div className="project-content">
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close"
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>
            <img src={selectedProject.image} alt={selectedProject.title} className="modal-image" />
            <div className="modal-body">
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.description}</p>
              <div className="modal-technologies">
                {selectedProject.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
              <a href={selectedProject.link} className="btn btn-primary">
                Voir le projet <FaExternalLinkAlt />
              </a>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Projects;