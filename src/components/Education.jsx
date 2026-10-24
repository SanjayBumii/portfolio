import React from 'react';
import { educationData } from '../data/education';
import { GraduationCap, MapPin, Calendar, BookOpen, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section" style={{ paddingTop: '50px' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <GraduationCap size={14} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">
            Higher <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle">
            Formal computer applications foundation, software concepts, and algorithmic training.
          </p>
        </div>

        <div className="timeline-wrapper">
          {educationData.map((edu, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-marker gold glowing-marker" />

              <div className="glass-card education-card interactive-target">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role" style={{ fontSize: '1.45rem' }}>
                      {edu.degree}
                    </h3>
                    <div className="education-meta" style={{ marginTop: '8px' }}>
                      <span className="education-meta-item">
                        <Award size={15} />
                        <span>{edu.institution}</span>
                      </span>
                      <span className="education-meta-item">
                        <MapPin size={15} />
                        <span>{edu.location}</span>
                      </span>
                      <span className="education-meta-item">
                        <Calendar size={15} />
                        <span>{edu.period}</span>
                      </span>
                    </div>
                  </div>

                  <span className="badge badge-gold" style={{ fontSize: '0.8rem' }}>
                    {edu.status}
                  </span>
                </div>

                <p className="timeline-desc" style={{ marginTop: '14px' }}>
                  "{edu.description}"
                </p>

                <div>
                  <h4
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-light)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginTop: '20px',
                    }}
                  >
                    <BookOpen size={16} color="#8b5cf6" />
                    <span>Academic Focus Areas</span>
                  </h4>

                  <div className="courses-grid">
                    {edu.focusAreas.map((course) => (
                      <div key={course} className="course-badge">
                        <span style={{ color: '#f59e0b' }}>✓</span>
                        <span>{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
