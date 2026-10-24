import React, { useState } from 'react';
import { ArrowRight, FileDown, Send, Database, Server, Atom, Terminal, Sparkles, Layers } from 'lucide-react';
import { contactInfo } from '../data/socialLinks';

const Hero = ({ onOpenResume }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: (y / (rect.height / 2)) * -8,
      y: (x / (rect.width / 2)) * 8,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Headings & Professional Summary */}
          <div className="hero-content">
            <div className="hero-badge animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <span className="status-ping">
                <span className="status-ping-outer" />
                <span className="status-ping-inner" />
              </span>
              <span>MERN STACK DEVELOPER</span>
            </div>

            <h1 className="hero-title-greeting animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Hi, I'm <span className="name-highlight">Sanjay . S</span>
            </h1>

            <h2 className="hero-title-role animate-slide-up" style={{ animationDelay: '0.3s' }}>
              Building <span className="accent-text">Modern Web Experiences.</span>
            </h2>

            <p className="hero-description animate-fade-in" style={{ animationDelay: '0.4s' }}>
              {contactInfo.summary}
            </p>

            <div className="hero-actions animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollTo('projects')}
                id="btn-view-projects"
              >
                <span>View Projects</span>
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="btn btn-gold"
                onClick={onOpenResume}
                id="btn-download-resume"
              >
                <FileDown size={17} />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollTo('contact')}
                id="btn-contact-hero"
              >
                <Send size={15} />
                <span>Contact Me</span>
              </button>
            </div>

            <div className="hero-quick-stats animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="stat-item">
                <span className="stat-value gold">BCA</span>
                <span className="stat-label">Computer Applications</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">MERN</span>
                <span className="stat-label">Full Stack Developer</span>
              </div>
              <div className="stat-item">
                <span className="stat-value purple">Karur</span>
                <span className="stat-label">Tamil Nadu, India</span>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Glassmorphism MERN Visual with Galaxy Core & Orbital Rings */}
          <div
            className="hero-visual-wrapper animate-scale-in"
            style={{ animationDelay: '0.5s' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Galaxy Core Cosmic Glow */}
            <div className="galaxy-core-glow" aria-hidden="true" />

            {/* Scientific Orbital Rings */}
            <div className="orbital-ring orbital-ring-1" aria-hidden="true">
              <span className="orbital-node node-1" />
            </div>
            <div className="orbital-ring orbital-ring-2" aria-hidden="true">
              <span className="orbital-node node-2" />
            </div>

            <div
              className="hero-visual-card"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              {/* Floating Tech Chips */}
              <div className="floating-tech-pill pill-react">
                <Atom size={16} color="#38bdf8" />
                <span>React.js</span>
              </div>

              <div className="floating-tech-pill pill-node">
                <Terminal size={16} color="#22c55e" />
                <span>Node.js</span>
              </div>

              <div className="floating-tech-pill pill-mongo">
                <Database size={16} color="#10b981" />
                <span>MongoDB</span>
              </div>

              {/* Central Premium Card Content */}
              <div className="mern-hero-banner">
                <div className="mern-badge-label">
                  <Sparkles size={14} color="#f59e0b" />
                  <span>ARCHITECTURE</span>
                </div>
                <h3 className="mern-hero-title">MERN STACK</h3>
                <p className="mern-hero-sub">Full Stack Engineering Ecosystem</p>
              </div>

              {/* 4 Tech Pillars Inside the Card */}
              <div className="mern-stack-quad">
                <div className="mern-pillar pillar-mongo">
                  <div className="pillar-icon">
                    <Database size={20} color="#10b981" />
                  </div>
                  <div className="pillar-info">
                    <span className="pillar-name">MongoDB</span>
                    <span className="pillar-role">Document Database</span>
                  </div>
                </div>

                <div className="mern-pillar pillar-express">
                  <div className="pillar-icon">
                    <Server size={20} color="#a855f7" />
                  </div>
                  <div className="pillar-info">
                    <span className="pillar-name">Express.js</span>
                    <span className="pillar-role">Backend Framework</span>
                  </div>
                </div>

                <div className="mern-pillar pillar-react">
                  <div className="pillar-icon">
                    <Atom size={20} color="#38bdf8" />
                  </div>
                  <div className="pillar-info">
                    <span className="pillar-name">React.js</span>
                    <span className="pillar-role">Frontend UI Library</span>
                  </div>
                </div>

                <div className="mern-pillar pillar-node">
                  <div className="pillar-icon">
                    <Terminal size={20} color="#22c55e" />
                  </div>
                  <div className="pillar-info">
                    <span className="pillar-name">Node.js</span>
                    <span className="pillar-role">JavaScript Runtime</span>
                  </div>
                </div>
              </div>

              {/* Active Developer Badge */}
              <div className="developer-status-bar">
                <div className="status-indicator-live" />
                <span>Open for Full-Time Roles &amp; Engineering Opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
