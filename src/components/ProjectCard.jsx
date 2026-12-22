import React from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Calendar,
  CheckCircle2,
  ArrowUpRight,
  Star,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const hasRealUrl = (url) => Boolean(url && url !== '#' && /^https?:\/\//i.test(url));

const ProjectCard = ({ project, index, totalCount = 2, onSelectProject }) => {
  const showGithub = hasRealUrl(project.github);
  const showLiveDemo = hasRealUrl(project.liveDemo);

  return (
    <motion.article
      layout
      className={`royal-project-card ${
        project.featured ? 'featured-project-card' : ''
      }`}
      data-index={index}
      aria-label={`${project.title} - ${project.subtitle}`}
      initial={{ opacity: 0, y: 34, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.95 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6 }}
    >
      <span className="project-border-runner" aria-hidden="true" />
      <div className="project-card-header-bar">
        <div className="project-number-badge">
          <span className="num-active">{project.number}</span>
          <span className="num-sep">/</span>
          <span className="num-max">{String(totalCount).padStart(2, '0')}</span>
        </div>

        <div className="project-header-meta">
          {project.featured && (
            <span className="badge badge-gold">
              <Star size={11} />
              <span>Featured Project</span>
            </span>
          )}
          <div className="project-card-date">
            <Calendar size={13} className="date-icon" />
            <span>{project.date}</span>
          </div>
        </div>
      </div>

      <div className={project.featured ? 'project-featured-split' : 'project-standard-stack'}>
        <div className="project-preview-frame">
          <img
            src={project.image}
            alt={`${project.title} - ${project.subtitle}`}
            className="project-preview-img"
            loading="lazy"
          />
          <div className="project-preview-overlay" />
          <span className="project-category-chip">{project.category}</span>
        </div>

        <div className="project-card-content">
          <div className="project-title-group">
            <h3 className="project-royal-title">{project.title}</h3>
            <div className="project-gold-accent-line" />
            <span className="project-royal-subtitle">{project.subtitle}</span>
          </div>

          <p className="project-royal-description">{project.description}</p>

          {project.features && project.features.length > 0 && (
            <div className="project-features-box">
              <span className="features-box-label">Key Capabilities</span>
              <ul className="features-box-list">
                {project.features.slice(0, project.featured ? 4 : 3).map((feat, fIdx) => (
                  <li key={fIdx} className="features-box-item">
                    <CheckCircle2 size={14} className="feature-check-icon" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-tech-pills-row" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <span key={tech} className="royal-tech-badge">
                {tech}
              </span>
            ))}
          </div>

          <div className="project-action-buttons-row">
            <div className="project-action-primary-group">
              {showGithub && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-project-github"
                  aria-label={`View ${project.title} code repository on GitHub`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <GithubIcon size={15} />
                  <span>GitHub</span>
                </motion.a>
              )}

              {showLiveDemo && (
                <motion.a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-project-demo"
                  aria-label={`Open live demo of ${project.title}`}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                >
                  <ExternalLink size={15} />
                  <span>Live Demo</span>
                </motion.a>
              )}
            </div>

            <motion.button
              type="button"
              className="btn-project-details"
              onClick={() => onSelectProject(project)}
              aria-label={`View complete specifications for ${project.title}`}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>View Details</span>
              <ArrowUpRight size={15} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
