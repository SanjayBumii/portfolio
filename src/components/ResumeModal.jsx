import React, { useEffect } from 'react';
import { X, FileDown, ExternalLink, GraduationCap, Briefcase, Award, FolderGit2 } from 'lucide-react';
import { contactInfo } from '../data/socialLinks';

const ResumeModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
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

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="modal-container"
        style={{ maxWidth: '680px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-header-left">
            <h3 id="resume-modal-title" className="modal-title">
              Verified Resume
            </h3>
            <span className="modal-category-tag">{contactInfo.name} • {contactInfo.role}</span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close resume overview"
          >
            <X size={20} />
          </button>
        </div>

        <div className="resume-modal-body">
          <div className="resume-preview-sheet">
            <div className="resume-sheet-header">
              <div>
                <div className="resume-sheet-name">{contactInfo.name}</div>
                <div className="resume-sheet-title">{contactInfo.role}</div>
              </div>
              <div className="resume-sheet-contact">
                <div>{contactInfo.location}</div>
                <div>{contactInfo.email}</div>
                <div>+91 {contactInfo.phone}</div>
              </div>
            </div>

            <div className="resume-sheet-section">
              <div className="resume-sheet-h3">Professional Summary</div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-light)', lineHeight: '1.6' }}>
                "{contactInfo.summary}"
              </p>
            </div>

            <div className="resume-sheet-section">
              <div className="resume-sheet-h3">Education</div>
              <div style={{ fontSize: '0.88rem', fontWeight: '600', color: '#ffffff' }}>
                Bachelor of Computer Applications (BCA)
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-gold-light)' }}>
                Srimad Andavan Arts and Science College • Trichy, India (06/2023 – 04/2026)
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Gained knowledge in programming, web development, databases, and computer applications.
              </p>
            </div>

            <div className="resume-sheet-section">
              <div className="resume-sheet-h3">Experience</div>
              <div style={{ fontSize: '0.88rem', fontWeight: '600', color: '#ffffff' }}>
                Web Development Intern — Fantasy Solution
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Worked with frontend technologies and improved practical coding skills.
              </p>
            </div>

            <div className="resume-sheet-section">
              <div className="resume-sheet-h3">Certification</div>
              <div style={{ fontSize: '0.88rem', fontWeight: '600', color: '#ffffff' }}>
                Full Stack Web Development (MERN Stack)
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-purple-light)' }}>
                Vinsup Infotech Coimbatore • 2026
              </div>
            </div>

            <div className="resume-sheet-section" style={{ marginBottom: '0' }}>
              <div className="resume-sheet-h3">Key Projects</div>
              <ul style={{ paddingLeft: '18px', fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <li><strong>Expense Tracker (08/2026 – 09/2026):</strong> Full-stack MERN application with auth, tracking, and reports.</li>
                <li><strong>E-Commerce (02/2026 – 03/2026):</strong> Responsive React.js storefront with cart and ordering.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <a
            href={contactInfo.resumePath}
            download="Sanjay_Resume.pdf"
            className="btn btn-gold"
            id="btn-modal-download-pdf"
          >
            <FileDown size={18} />
            <span>Download PDF File</span>
          </a>

          <a
            href={contactInfo.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <ExternalLink size={16} />
            <span>Open in Tab</span>
          </a>

          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
