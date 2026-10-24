import React from 'react';
import { skillCategories } from '../data/skills';
import {
  Cpu,
  Atom,
  Code2,
  FileCode,
  Palette,
  Terminal,
  Server,
  Database,
  Network,
  GitBranch,
  Laptop,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const skillIconConfig = {
  'React.js': { icon: Atom, color: '#38bdf8' },
  'JavaScript': { icon: Code2, color: '#f0c342' },
  'HTML': { icon: FileCode, color: '#f97316' },
  'CSS': { icon: Palette, color: '#38bdf8' },
  'Node.js': { icon: Terminal, color: '#22c55e' },
  'Express.js': { icon: Server, color: '#c084fc' },
  'MongoDB': { icon: Database, color: '#10b981' },
  'REST API': { icon: Network, color: '#06b6d4' },
  'Git': { icon: GitBranch, color: '#f43f5e' },
  'GitHub': { icon: GithubIcon, color: '#ffffff' },
  'VS Code': { icon: Laptop, color: '#0ea5e9' },
};

const Skills = () => {
  let globalCardIndex = 0;

  return (
    <section id="skills" className="section skills-section-root">
      {/* Subtle Cosmic Depth Elements Behind Skills */}
      <div className="skills-cosmic-backdrop" aria-hidden="true">
        <div className="skills-nebula-glow" />
        <div className="skills-orbital-curve" />
      </div>

      <div className="container relative-z">
        {/* Skills Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Cpu size={14} />
            <span>SKILLS</span>
          </div>
          <h2 className="section-title">
            Technologies I <span className="gradient-text">Build With</span>
          </h2>
          <p className="section-subtitle">
            Core technologies and developer tools from my verified resume used to engineer clean, responsive, and production-grade web applications.
          </p>
        </div>

        {/* Skill Category Groups with Royal Headings & Collectible Cards */}
        <div className="skills-categories-container">
          {skillCategories.map((category) => (
            <div key={category.id} className="skill-category-group">
              {/* Category Header with Gold Accent Line */}
              <div className="skill-category-header">
                <div className="skill-category-title-row">
                  <span className="skill-category-label">{category.title}</span>
                  <span className="skill-category-count">{category.skills.length} TECHNOLOGIES</span>
                </div>
                <div className="category-gold-line" />
              </div>

              {/* Grid of Individual Royal Collectible Skill Cards */}
              <div className="skills-collectible-grid">
                {category.skills.map((skill) => {
                  const currentIdx = globalCardIndex++;
                  const config = skillIconConfig[skill.name] || { icon: Cpu, color: '#d4af37' };
                  const IconComponent = config.icon;

                  return (
                    <div
                      key={skill.name}
                      className="luxury-skill-card interactive-target animate-slide-up"
                      style={{ animationDelay: `${currentIdx * 0.05}s` }}
                    >
                      {/* Premium Light Sweep Reflection */}
                      <div className="skill-card-light-sweep" aria-hidden="true" />

                      {/* Card Top: Luxury Icon Container & Gold Dot */}
                      <div className="skill-card-top">
                        <div className="skill-icon-luxury-box">
                          <IconComponent size={22} color={config.color} />
                        </div>
                        <span className="skill-card-sparkle" />
                      </div>

                      {/* Card Content */}
                      <div className="skill-card-content">
                        <h4 className="skill-tech-name">{skill.name}</h4>
                        <span className="skill-tech-tag">{skill.tag}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
