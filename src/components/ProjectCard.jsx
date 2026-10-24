import React from 'react';
import { ExternalLink, Calendar, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const ProjectCard = ({ project, index, onSelectProject }) => {
  return (
    <article
      className="royal-project-card interactive-target"
      data-index={index}
      tabIndex={0}
      aria-label={`${project.title} - ${project.subtitle}`}
    >
      {/* 8. Gold diagonal reflection sweep on hover */}
      <div className="project-card-light-sweep" aria-hidden="true" />

      {/* Card Header Info Strip */}
      <div className="project-card-header-bar">
        <div className="project-number-badge">
          <span className="num-active">{project.number}</span>
          <span className="num-sep">/</span>
          <span className="num-max">02</span>
        </div>

        <div className="project-card-date">
          <Calendar size={13} className="date-icon" />
          <span>{project.date}</span>
        </div>
      </div>

      {/* 7. Project Preview Image with Overlay and Zoom */}
      <div className="project-preview-frame">
        <img
          src={project.image}
          alt={`${project.title} full-stack user interface mockup`}
          className="project-preview-img"
          loading="lazy"
        />
        <div className="project-preview-overlay" />
        <span className="project-category-chip">{project.category}</span>
      </div>

      {/* Project Body */}
      <div className="project-card-content">
        {/* Project Title + Gold Accent Line */}
        <div className="project-title-group">
          <h3 className="project-royal-title">{project.title}</h3>
          <div className="project-gold-accent-line" />
          <span className="project-royal-subtitle">{project.subtitle}</span>
        </div>

        {/* Project Description */}
        <p className="project-royal-description">{project.description}</p>

        {/* Key Implementations List */}
        {project.features && project.features.length > 0 && (
          <div className="project-features-box">
            <span className="features-box-label">Technical Highlights:</span>
            <ul className="features-box-list">
              {project.features.slice(0, 3).map((feat, fIdx) => (
                <li key={fIdx} className="features-box-item">
                  <CheckCircle2 size={14} className="feature-check-icon" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Technology Badges (Rounded Pills) */}
        <div className="project-tech-pills-row" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <span key={tech} className="royal-tech-badge">
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons: GitHub & Live Demo */}
        <div className="project-action-buttons-row">
          <div className="project-action-primary-group">
            <button
              type="button"
              className="btn-project-github"
              onClick={() =>
                alert(`GitHub Repository: Source code repository for ${project.title} can be connected here.`)
              }
              aria-label={`View ${project.title} code repository on GitHub`}
            >
              <GithubIcon size={15} />
              <span>GitHub</span>
            </button>

            <button
              type="button"
              className="btn-project-demo"
              onClick={() =>
                alert(`Live Demo: Deployment URL for ${project.title} can be launched here.`)
              }
              aria-label={`Open live demonstration of ${project.title}`}
            >
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </button>
          </div>

          <button
            type="button"
            className="btn-project-details"
            onClick={() => onSelectProject(project)}
            aria-label={`View complete specifications for ${project.title}`}
          >
            <span>Details</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
