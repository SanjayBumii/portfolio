import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  FileDown,
  ExternalLink,
  Maximize2,
  Mail,
  Phone,
  GraduationCap,
  Award,
  Code2,
  FolderGit2,
  Eye,
} from 'lucide-react';
import { contactInfo } from '../data/socialLinks';
import Reveal from './Reveal';

const resumeSkillGroups = [
  {
    label: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'REST API', 'JWT', 'bcrypt'],
  },
  {
    label: 'Database',
    items: ['MongoDB'],
  },
  {
    label: 'Programming',
    items: ['Java'],
  },
  {
    label: 'Tools',
    items: ['VS Code', 'Postman', 'Git', 'GitHub'],
  },
];

const ResumeSection = ({ onOpenResume }) => {
  const [viewMode, setViewMode] = useState('preview');

  return (
    <section id="resume" className="section resume-section-root" aria-label="Resume Section">
      <div className="container">
        <Reveal className="section-header">
          <div className="section-badge">
            <FileText size={14} />
            <span>Official Resume</span>
          </div>
          <h2 className="section-title">
            Curriculum <span className="gradient-text">Vitae</span>
          </h2>
          <p className="section-subtitle">
            Preview my profile directly below, view the official PDF in your browser, or download it for your hiring records.
          </p>
        </Reveal>

        {/* Controls Bar */}
        <Reveal className="resume-section-toolbar" delay={0.08}>
          <div className="resume-mode-switch" role="tablist" aria-label="Resume view mode">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'preview'}
              className={`resume-mode-btn ${viewMode === 'preview' ? 'active' : ''}`}
              onClick={() => setViewMode('preview')}
            >
              <Eye size={15} />
              <span>Styled Preview</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'pdf'}
              className={`resume-mode-btn ${viewMode === 'pdf' ? 'active' : ''}`}
              onClick={() => setViewMode('pdf')}
            >
              <FileText size={15} />
              <span>PDF Document</span>
            </button>
          </div>

          <div className="resume-toolbar-actions">
            <motion.a
              href={contactInfo.resumePath}
              download="Sanjay_S_Resume.pdf"
              className="btn btn-gold"
              id="btn-section-download-resume"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FileDown size={17} />
              <span>Download Resume PDF</span>
            </motion.a>

            <motion.a
              href={contactInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              id="btn-section-view-resume"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <ExternalLink size={16} />
              <span>View Resume</span>
            </motion.a>

            <motion.button
              type="button"
              className="btn btn-outline"
              onClick={onOpenResume}
              id="btn-section-expand-resume"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Maximize2 size={15} />
              <span>Expand</span>
            </motion.button>
          </div>
        </Reveal>

        {/* Resume Card Container */}
        <motion.div
          className="glass-card resume-showcase-shell"
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.68, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <AnimatePresence mode="wait">
            {viewMode === 'pdf' ? (
              <motion.div
                key="pdf-view"
                className="resume-pdf-frame-wrapper"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              >
                <iframe
                  src={contactInfo.resumePath}
                  title="Sanjay S Official Resume PDF"
                  className="resume-pdf-iframe"
                />
                <p className="resume-pdf-fallback-note">
                  Having trouble viewing the embedded PDF?{' '}
                  <a
                    href={contactInfo.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open PDF in a new tab
                  </a>{' '}
                  or{' '}
                  <a
                    href={contactInfo.resumePath}
                    download="Sanjay_S_Resume.pdf"
                  >
                    download it directly
                  </a>
                  .
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="preview-view"
                className="resume-inline-sheet"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
              >
              {/* Top Navy/Cyan/Purple Header */}
              <div className="resume-inline-header">
                <div>
                  <h3 className="resume-inline-name">Sanjay S</h3>
                  <p className="resume-inline-role">Junior MERN Stack Developer</p>
                </div>

                <div className="resume-inline-contact">
                  <a href={`mailto:${contactInfo.email}`}>
                    <Mail size={14} />
                    <span>{contactInfo.email}</span>
                  </a>
                  <a href={`tel:+91${contactInfo.phone}`}>
                    <Phone size={14} />
                    <span>+91 {contactInfo.phone}</span>
                  </a>
                </div>
              </div>

              {/* Professional Summary */}
              <div className="resume-inline-block">
                <h4 className="resume-inline-heading">Professional Summary</h4>
                <p className="resume-inline-text">{contactInfo.summary}</p>
              </div>

              {/* Two-column compact layout */}
              <div className="resume-inline-grid">
                {/* Left Column */}
                <div className="resume-inline-col">
                  <div className="resume-inline-block">
                    <h4 className="resume-inline-heading">
                      <GraduationCap size={15} />
                      <span>Education</span>
                    </h4>
                    <div className="resume-inline-entry">
                      <strong>Bachelor of Computer Applications (BCA)</strong>
                      <span>Srimad Andavan Arts and Science College</span>
                      <span className="resume-inline-meta">2023–2026</span>
                    </div>
                  </div>

                  <div className="resume-inline-block">
                    <h4 className="resume-inline-heading">
                      <Award size={15} />
                      <span>Certification</span>
                    </h4>
                    <div className="resume-inline-entry">
                      <strong>MERN Stack Development</strong>
                      <span>Vinsup Academy, Coimbatore</span>
                      <span className="resume-inline-meta">12-10-2026</span>
                    </div>
                  </div>

                  <div className="resume-inline-block">
                    <h4 className="resume-inline-heading">
                      <FolderGit2 size={15} />
                      <span>Featured Project</span>
                    </h4>
                    <div className="resume-inline-entry">
                      <strong>
                        Expense Tracker &ndash; Personal Finance Management System
                      </strong>
                      <p className="resume-inline-text" style={{ marginTop: '6px' }}>
                        Developed a MERN Stack-based Expense Tracker application to manage personal income, expenses, and savings. Implemented user authentication, expense management, category-wise tracking, and an admin dashboard.
                      </p>
                      <a
                        href="https://expensetrackerfrontend-eight.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="resume-inline-project-link"
                      >
                        <ExternalLink size={13} />
                        <span>expensetrackerfrontend-eight.vercel.app</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="resume-inline-col">
                  <div className="resume-inline-block">
                    <h4 className="resume-inline-heading">
                      <Code2 size={15} />
                      <span>Technical Skills</span>
                    </h4>
                    <div className="resume-inline-skills">
                      {resumeSkillGroups.map((group) => (
                        <div key={group.label} className="resume-inline-skill-group">
                          <span className="resume-inline-skill-label">
                            {group.label}
                          </span>
                          <div className="resume-inline-skill-tags">
                            {group.items.map((item) => (
                              <span key={item} className="resume-inline-tag">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeSection;
