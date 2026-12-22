import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/experience';
import { Briefcase, CheckCircle2, Building2 } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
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

          {experienceData.map((item, idx) => (
            <div key={item.role} className="timeline-item">
              <motion.div
                className="timeline-marker glowing-marker"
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
                className="glass-card timeline-card"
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
                  <div className="timeline-title-area">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <Building2 size={16} color="#B6FF00" />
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
                    <motion.li
                      key={hIdx}
                      className="timeline-highlight-point"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.18 + hIdx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <CheckCircle2 size={15} color="#B6FF00" className="timeline-check-icon" />
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="timeline-tags">
                  {item.skills.map((s) => (
                    <span key={s} className="tech-tag-premium">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
