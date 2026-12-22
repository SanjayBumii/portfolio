import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle2, Cpu, ExternalLink } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const hasRealUrl = (url) => Boolean(url && url !== '#' && /^https?:\/\//i.test(url));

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

  const showGithub = hasRealUrl(project.github);
  const showLiveDemo = hasRealUrl(project.liveDemo);

  return (
    <motion.div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
    >
      <motion.div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="modal-header">
          <div className="modal-header-left">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="badge badge-gold">{project.number}</span>
              <span className="modal-category-tag">{project.category}</span>
            </div>
            <h3
              id="modal-project-title"
              className="modal-title"
              style={{ marginTop: '4px' }}
            >
              {project.title}
            </h3>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {project.subtitle} &bull; {project.date}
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
                <CheckCircle2 size={18} color="#B6FF00" />
                <span>Key Features</span>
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
              <Cpu size={18} color="#B6FF00" />
              <span>Technologies Used</span>
            </h4>
            <div className="modal-tech-pills">
              {project.technologies.map((tech) => (
                <span key={tech} className="royal-tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          {showGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
          )}

          {showLiveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <ExternalLink size={16} />
              <span>Live Demo</span>
            </a>
          )}

          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;
