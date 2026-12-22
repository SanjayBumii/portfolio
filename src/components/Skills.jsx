import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import {
  Cpu,
  Atom,
  Code2,
  Coffee,
  FileCode,
  Palette,
  LayoutTemplate,
  Terminal,
  Server,
  Database,
  Network,
  KeyRound,
  ShieldCheck,
  GitBranch,
  Laptop,
  Send,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import Reveal from './Reveal';

const skillIconMap = {
  HTML: FileCode,
  CSS: Palette,
  JavaScript: Code2,
  'React.js': Atom,
  Bootstrap: LayoutTemplate,
  'Node.js': Terminal,
  'Express.js': Server,
  'REST API': Network,
  JWT: KeyRound,
  bcrypt: ShieldCheck,
  MongoDB: Database,
  Java: Coffee,
  'VS Code': Laptop,
  Postman: Send,
  Git: GitBranch,
  GitHub: GithubIcon,
};

const Skills = () => {
  return (
    <section id="skills" className="section skills-section-root">
      <div className="container relative-z">
        <Reveal className="section-header">
          <div className="section-badge">
            <Cpu size={14} />
            <span>Technical Skills</span>
          </div>
          <h2 className="section-title">
            Tools &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Frontend, backend, database, programming, and developer tools I use to engineer responsive MERN stack applications.
          </p>
        </Reveal>

        <div className="skills-categories-container">
          {skillCategories.map((category, catIdx) => (
            <Reveal
              key={category.id}
              className="skill-category-group"
              delay={catIdx * 0.06}
            >
              <div className="skill-category-sidebar">
                <span className="skill-category-index">{category.categoryNumber}</span>
                <h3 className="skill-category-label">{category.title}</h3>
                <p className="skill-category-desc">{category.description}</p>
              </div>

              <div className="skills-collectible-grid">
                {category.skills.map((skill, idx) => {
                  const IconComponent = skillIconMap[skill.name] || Cpu;

                  return (
                    <motion.div
                      key={skill.name}
                      className="luxury-skill-card"
                      initial={{ opacity: 0, y: 20, scale: 0.94 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.055,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{
                        y: -6,
                        scale: 1.035,
                        rotateX: 6,
                        rotateY: -6,
                        transition: { type: 'spring', stiffness: 320, damping: 20 },
                      }}
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <span className="skill-border-sweep" aria-hidden="true" />

                      <div className="skill-card-top">
                        <motion.div
                          className="skill-icon-luxury-box"
                          whileHover={{ rotate: 8, scale: 1.12 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                        >
                          <IconComponent size={20} />
                        </motion.div>
                        <span className="skill-card-marker" aria-hidden="true" />
                      </div>

                      <div className="skill-card-content">
                        <h4 className="skill-tech-name">{skill.name}</h4>
                        <span className="skill-tech-tag">{skill.tag}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
