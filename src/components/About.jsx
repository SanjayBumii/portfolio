import React from 'react';
import { contactInfo } from '../data/socialLinks';
import { GraduationCap, Layers, Compass, MapPin, CheckCircle2, UserCheck } from 'lucide-react';

const factualPanels = [
  {
    label: 'ROLE',
    value: 'MERN Stack Developer',
    detail: 'Full-Stack JavaScript Engineering',
    icon: Layers,
    accent: '#a855f7',
  },
  {
    label: 'EDUCATION',
    value: 'BCA',
    detail: 'Bachelor of Computer Applications',
    icon: GraduationCap,
    accent: '#f59e0b',
  },
  {
    label: 'SPECIALIZATION',
    value: 'Full Stack Web Development',
    detail: 'Responsive UI & Scalable APIs',
    icon: Compass,
    accent: '#38bdf8',
  },
  {
    label: 'LOCATION',
    value: 'Karur, Tamil Nadu',
    detail: 'Tamil Nadu, India',
    icon: MapPin,
    accent: '#10b981',
  },
];

const coreStrengths = [
  'Full-Stack MERN Architecture',
  'Responsive Interface Design',
  'RESTful API Engineering',
  'MongoDB Schema Modeling',
  'Problem Solving & Logic',
  'Continuous Technical Learning',
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span className="dot" />
            <span>Profile Overview</span>
          </div>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            A verified look at my academic foundation, technical competencies, and passion for web development.
          </p>
        </div>

        <div className="about-grid">
          {/* Left: Professional Summary Card */}
          <div className="glass-card about-text-card">
            <div className="about-intro-badge">
              <UserCheck size={16} />
              <span>Professional Summary</span>
            </div>

            <div className="about-paragraphs">
              <p className="summary-quote">
                "{contactInfo.summary}"
              </p>
              <p>
                My development workflow centers around building clean, maintainable, and user-centric
                digital solutions. From designing intuitive component hierarchies in React to configuring
                robust routing with Express and managing structured document data in MongoDB, I focus on
                delivering reliable full-stack applications.
              </p>
            </div>

            <div className="about-highlight-chips">
              {coreStrengths.map((item) => (
                <div key={item} className="chip-item">
                  <CheckCircle2 size={14} color="#a855f7" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Verified Information Panels */}
          <div className="about-cards-grid">
            {factualPanels.map((panel) => {
              const Icon = panel.icon;
              return (
                <div key={panel.label} className="glass-card info-card">
                  <div className="info-card-header">
                    <span className="info-card-label">{panel.label}</span>
                    <div
                      className="info-card-icon"
                      style={{
                        background: `${panel.accent}18`,
                        borderColor: `${panel.accent}40`,
                        color: panel.accent,
                      }}
                    >
                      <Icon size={20} />
                    </div>
                  </div>
                  <div>
                    <div className="info-card-value">{panel.value}</div>
                    <div className="info-card-sub">{panel.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
