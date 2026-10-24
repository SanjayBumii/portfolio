import React from 'react';
import { experienceData } from '../data/experience';
import { Briefcase, CheckCircle2, Building2 } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Briefcase size={14} />
            <span>Internship &amp; Industry Exposure</span>
          </div>
          <h2 className="section-title">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Practical industry foundation and hands-on software development experience.
          </p>
        </div>

        <div className="timeline-wrapper">
          {experienceData.map((item, idx) => (
            <div key={item.role} className="timeline-item">
              <div className="timeline-marker glowing-marker" />

              <div className="glass-card timeline-card interactive-target">
                <div className="timeline-header">
                  <div className="timeline-title-area">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <Building2 size={16} color="#f59e0b" />
                      <span style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--color-gold-light)' }}>
                        {item.company}
                      </span>
                    </div>
                    <h3 className="timeline-role">{item.role}</h3>
                  </div>
                  <span className="badge badge-purple">{item.type}</span>
                </div>

                <p className="timeline-desc">{item.description}</p>

                <ul className="timeline-highlights">
                  {item.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="timeline-highlight-point">
                      <CheckCircle2 size={15} color="#8b5cf6" className="timeline-check-icon" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="timeline-tags">
                  {item.skills.map((s) => (
                    <span key={s} className="tech-tag-premium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
