import React, { useEffect } from 'react';
import { X, Calendar, CheckCircle2, Layers, Cpu, Code2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-header-left">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="badge badge-purple">{project.number}</span>
              <span className="modal-category-tag">{project.category}</span>
            </div>
            <h3 id="modal-project-title" className="modal-title" style={{ marginTop: '4px' }}>
              {project.title}
            </h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--color-gold-light)' }}>
              {project.date}
            </span>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="modal-body">
          <div className="modal-image-preview">
            <img src={project.image} alt={project.title} />
          </div>

          <div>
            <h4 className="modal-section-title">Project Overview</h4>
            <p className="modal-desc-text">{project.description}</p>
          </div>

          {project.features && (
            <div>
              <h4 className="modal-section-title">
                <CheckCircle2 size={18} color="#8b5cf6" />
                <span>All Implemented Features</span>
              </h4>
              <ul className="modal-feature-list">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="modal-feature-item">
                    <span className="modal-feature-bullet">▸</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="modal-section-title">
              <Cpu size={18} color="#f59e0b" />
              <span>Technology Stack</span>
            </h4>
            <div className="modal-tech-pills">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag-premium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              alert(`GitHub placeholder: Source code for ${project.title} can be connected to your repository.`)
            }
          >
            <GithubIcon size={16} />
            <span>GitHub Repository</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              alert(`Live demo placeholder: Deployment link for ${project.title} can be connected here.`)
            }
          >
            <span>Live Demonstration</span>
          </button>

          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
