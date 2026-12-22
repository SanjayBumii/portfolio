import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  FileDown,
  ExternalLink,
  Mail,
  Phone,
  FileText,
  Eye,
} from 'lucide-react';
import { contactInfo } from '../data/socialLinks';

const modalSkillGroups = [
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST API', 'JWT', 'bcrypt'],
  },
  {
    category: 'Database',
    items: ['MongoDB'],
  },
  {
    category: 'Programming',
    items: ['Java'],
  },
  {
    category: 'Tools',
    items: ['VS Code', 'Postman', 'Git', 'GitHub'],
  },
];

const ResumeModal = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState('preview');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <motion.div
            className="modal-container resume-modal-container"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="modal-header resume-modal-header">
              <div className="modal-header-left">
                <h3
                  id="resume-modal-title"
                  className="modal-title resume-modal-heading"
                >
                  <FileText
                    size={20}
                    className="resume-heading-icon"
                    aria-hidden="true"
                  />
                  <span>Official Resume</span>
                </h3>
                <span className="modal-category-tag">
                  Sanjay S &bull; Junior MERN Stack Developer
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="resume-modal-switch" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'preview'}
                    className={`resume-mode-btn ${
                      viewMode === 'preview' ? 'active' : ''
                    }`}
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                    onClick={() => setViewMode('preview')}
                  >
                    <Eye size={13} />
                    <span>Preview</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'pdf'}
                    className={`resume-mode-btn ${
                      viewMode === 'pdf' ? 'active' : ''
                    }`}
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                    onClick={() => setViewMode('pdf')}
                  >
                    <FileText size={13} />
                    <span>PDF</span>
                  </button>
                </div>

                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="resume-modal-body">
              {viewMode === 'pdf' ? (
                <iframe
                  src={contactInfo.resumePath}
                  title="Sanjay S Official Resume PDF"
                  className="resume-pdf-iframe"
                  style={{ height: '64vh', maxWidth: '794px' }}
                />
              ) : (
                <article className="resume-paper" aria-label="Resume Preview">
                  <div className="resume-paper-ribbon" aria-hidden="true">
                    <div className="resume-ribbon-navy" />
                    <div className="resume-ribbon-gold" />
                  </div>

                  <div className="resume-paper-content">
                    <header className="resume-paper-header">
                      <div className="resume-paper-identity">
                        <h2 className="resume-paper-name">Sanjay S</h2>
                        <div className="resume-paper-role-row">
                          <span className="resume-paper-role">
                            Junior MERN Stack Developer
                          </span>
                        </div>
                      </div>

                      <div className="resume-paper-contact">
                        <a
                          href={`mailto:${contactInfo.email}`}
                          className="resume-contact-link"
                        >
                          <Mail size={13} aria-hidden="true" />
                          <span>{contactInfo.email}</span>
                        </a>
                        <a
                          href={`tel:+91${contactInfo.phone}`}
                          className="resume-contact-link"
                        >
                          <Phone size={13} aria-hidden="true" />
                          <span>+91 {contactInfo.phone}</span>
                        </a>
                      </div>
                    </header>

                    <section className="resume-paper-section">
                      <h3 className="resume-paper-section-title">
                        Professional Summary
                      </h3>
                      <p className="resume-paper-summary">{contactInfo.summary}</p>
                    </section>

                    <section className="resume-paper-section">
                      <h3 className="resume-paper-section-title">
                        Technical Skills
                      </h3>
                      <div className="resume-skills-list">
                        {modalSkillGroups.map((group) => (
                          <div key={group.category} className="resume-skill-row">
                            <span className="resume-skill-category">
                              {group.category}
                            </span>
                            <div className="resume-skill-pills">
                              {group.items.map((item) => (
                                <span
                                  key={item}
                                  className={`resume-skill-pill ${
                                    [
                                      'React.js',
                                      'Node.js',
                                      'Express.js',
                                      'MongoDB',
                                    ].includes(item)
                                      ? 'resume-skill-pill-core'
                                      : ''
                                  }`}
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="resume-paper-section">
                      <h3 className="resume-paper-section-title">Project</h3>
                      <div className="resume-projects-list">
                        <div className="resume-project-item">
                          <div className="resume-entry-top">
                            <h4 className="resume-project-title">
                              Expense Tracker &ndash; Personal Finance Management System
                            </h4>
                            <span className="resume-entry-period">
                              MERN Stack
                            </span>
                          </div>
                          <p
                            className="resume-paper-summary"
                            style={{ marginTop: '6px' }}
                          >
                            Developed a MERN Stack-based Expense Tracker application to manage personal income, expenses, and savings. Implemented user authentication, expense management, category-wise tracking, and an admin dashboard.
                          </p>
                          <a
                            href="https://expensetrackerfrontend-eight.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="resume-inline-project-link"
                          >
                            <ExternalLink size={13} />
                            <span>https://expensetrackerfrontend-eight.vercel.app/</span>
                          </a>
                        </div>
                      </div>
                    </section>

                    <section className="resume-paper-section">
                      <h3 className="resume-paper-section-title">Education</h3>
                      <div className="resume-entry-row">
                        <div className="resume-entry-main">
                          <h4 className="resume-entry-title">
                            Bachelor of Computer Applications (BCA)
                          </h4>
                          <p className="resume-entry-sub">
                            Srimad Andavan Arts and Science College
                          </p>
                        </div>
                        <div className="resume-entry-meta">
                          <span className="resume-entry-period">2023–2026</span>
                        </div>
                      </div>
                    </section>

                    <section className="resume-paper-section resume-paper-section-last">
                      <h3 className="resume-paper-section-title">
                        Certification
                      </h3>
                      <div className="resume-entry-row">
                        <div className="resume-entry-main">
                          <h4 className="resume-entry-title">
                            MERN Stack Development
                          </h4>
                          <p className="resume-entry-sub">
                            Vinsup Academy, Coimbatore
                          </p>
                        </div>
                        <div className="resume-entry-meta">
                          <span className="resume-entry-period">12-10-2026</span>
                        </div>
                      </div>
                    </section>
                  </div>

                  <footer className="resume-paper-footer">
                    <div className="resume-paper-footer-left">
                      <span className="resume-footer-brand">SANJAY S</span>
                      <span className="resume-footer-dot" aria-hidden="true">
                        &bull;
                      </span>
                      <span>Junior MERN Stack Developer</span>
                    </div>
                    <div className="resume-paper-footer-right">
                      {contactInfo.email}
                      <span className="resume-footer-dot" aria-hidden="true">
                        &bull;
                      </span>
                      +91 {contactInfo.phone}
                    </div>
                  </footer>
                </article>
              )}
            </div>

            <div className="modal-footer resume-modal-footer">
              <a
                href={contactInfo.resumePath}
                download="Sanjay_S_Resume.pdf"
                className="btn btn-gold resume-btn-download"
                id="btn-modal-download-pdf"
              >
                <FileDown size={18} />
                <span>Download Resume PDF</span>
              </a>

              <a
                href={contactInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                id="btn-modal-open-pdf"
              >
                <ExternalLink size={16} />
                <span>View Resume</span>
              </a>

              <button type="button" className="btn btn-outline" onClick={onClose}>
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
