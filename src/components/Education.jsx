import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from '../data/education';
import { GraduationCap, MapPin, Calendar, BookOpen, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section" style={{ paddingTop: '50px' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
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
        </motion.div>

        <div className="timeline-wrapper">
          <motion.div
            className="timeline-progress-rail"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top center' }}
            aria-hidden="true"
          />

          {educationData.map((edu, idx) => (
            <div key={idx} className="timeline-item">
              <motion.div
                className="timeline-marker gold glowing-marker"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  type: 'spring',
                  stiffness: 340,
                  damping: 20,
                  delay: idx * 0.1,
                }}
              />

              <motion.div
                className="glass-card education-card"
                initial={{ opacity: 0, x: 26 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.62,
                  delay: 0.1 + idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
              >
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
                    <BookOpen size={16} color="#B6FF00" />
                    <span>Academic Focus Areas</span>
                  </h4>

                  <div className="courses-grid">
                    {edu.focusAreas.map((course, cIdx) => (
                      <motion.div
                        key={course}
                        className="course-badge"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.38,
                          delay: 0.18 + cIdx * 0.06,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        whileHover={{ x: 3 }}
                      >
                        <span style={{ color: '#B6FF00' }}>✓</span>
                        <span>{course}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
