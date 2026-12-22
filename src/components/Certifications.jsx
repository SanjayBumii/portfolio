import React from 'react';
import { motion } from 'framer-motion';
import { certificationsData } from '../data/certifications';
import { ShieldCheck, CheckCircle2, Sparkles, FileBadge } from 'lucide-react';

const Certifications = () => {
  return (
    <section id="certificate" className="section" style={{ paddingTop: '50px', paddingBottom: '70px' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-badge">
            <ShieldCheck size={14} />
            <span>Verified Credentials</span>
          </div>
          <h2 className="section-title">
            Professional <span className="gradient-text">Certification</span>
          </h2>
          <p className="section-subtitle">
            Formal technical qualification verifying end-to-end full-stack engineering proficiency.
          </p>
        </motion.div>

        <div className="timeline-wrapper" style={{ maxWidth: '860px' }}>
          <motion.div
            className="timeline-progress-rail"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top center' }}
            aria-hidden="true"
          />

          {certificationsData.map((cert, idx) => (
            <div key={cert.id} className="timeline-item">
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
                className="glass-card cert-card-luxury"
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 + idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -5 }}
              >
                <div className="cert-luxury-top">
                  <motion.div
                    className="cert-seal-box"
                    whileHover={{ rotate: -6, scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                  >
                    <FileBadge size={32} color="#B6FF00" />
                  </motion.div>
                  <div className="cert-meta-tags">
                    <span className="badge badge-gold">{cert.year}</span>
                    <span className="badge badge-purple">Verified Certification</span>
                  </div>
                </div>

                <div className="cert-luxury-body">
                  <h3 className="cert-luxury-title">{cert.name}</h3>
                  <div className="cert-luxury-issuer">
                    <span className="issuer-label">Issuing Organization:</span>
                    <span className="issuer-value">{cert.issuer}</span>
                  </div>
                  <p className="cert-luxury-desc">{cert.description}</p>

                  <div className="cert-highlights-box">
                    <span className="cert-highlights-headline">Training Focus &amp; Practical Mastery:</span>
                    <ul className="cert-bullets">
                      {cert.highlights.map((h, i) => (
                        <motion.li
                          key={i}
                          className="cert-bullet-item"
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.18 + i * 0.07,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <CheckCircle2 size={14} color="#B6FF00" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>{h}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="cert-luxury-footer">
                  <div className="cert-signature-seal">
                    <Sparkles size={16} color="#B6FF00" />
                    <span>Vinsup Infotech • Coimbatore, India</span>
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

export default Certifications;
