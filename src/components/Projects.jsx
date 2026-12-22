import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import Reveal from './Reveal';
import { Sparkles } from 'lucide-react';

const categories = ['All', 'MERN Stack', 'Frontend'];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'MERN Stack') return project.category.includes('MERN');
    if (activeCategory === 'Frontend') return project.category.includes('Frontend');
    return true;
  });

  return (
    <section
      id="projects"
      className="section projects-section"
      aria-label="Featured Projects Showcase"
    >
      <div className="projects-cosmic-environment" aria-hidden="true">
        <div className="projects-galaxy-glow" />
        <div className="projects-nebula-cloud" />
        <div className="projects-particle-faint" />
      </div>

      <div className="container projects-container">
        <div className="projects-header-row">
          <Reveal className="section-header projects-header">
            <div className="section-badge">
              <Sparkles size={14} className="badge-sparkle-icon" />
              <span>Project Showcase</span>
            </div>

            <h2 className="projects-hero-title">
              Featured <span className="gradient-text-gold">Projects</span>
            </h2>

            <p className="projects-hero-subtitle">
              Selected full-stack and frontend projects showcasing my MERN stack development skills, clean UI design, and practical problem-solving.
            </p>
          </Reveal>

          <div
            className="projects-filter-bar"
            role="tablist"
            aria-label="Project categories"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`project-filter-btn ${
                  activeCategory === cat ? 'active' : ''
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div className="projects-showcase-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                totalCount={projects.length}
                onSelectProject={(proj) => setSelectedProject(proj)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
