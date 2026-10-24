import React from 'react';
import { socialLinks, contactInfo } from '../data/socialLinks';
import { ArrowUp, Mail, Phone, MapPin, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const socialIconMap = {
  Github: GithubIcon,
  GitHub: GithubIcon,
  Linkedin: LinkedinIcon,
  LinkedIn: LinkedinIcon,
};

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const technologies = [
  'React',
  'Node.js',
  'Express.js',
  'MongoDB',
  'JavaScript',
  'HTML',
  'CSS',
  'Git',
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="royal-footer" aria-label="Footer">
      {/* 3. FOOTER PREMIUM DIVIDER */}
      <div className="footer-royal-divider" aria-hidden="true">
        <div className="footer-divider-line left" />
        <div className="footer-divider-center">
          <span className="footer-divider-particle p-left" />
          <div className="footer-divider-diamond">✦</div>
          <span className="footer-divider-particle p-right" />
        </div>
        <div className="footer-divider-line right" />
      </div>

      {/* 2. FOOTER COSMIC BACKGROUND */}
      <div className="footer-cosmic-bg" aria-hidden="true">
        <div className="footer-nebula footer-nebula-purple" />
        <div className="footer-nebula footer-nebula-blue" />
        <div className="footer-nebula footer-nebula-gold" />
        <div className="footer-cosmic-stars" />
        <div className="footer-cosmic-trail trail-1" />
        <div className="footer-cosmic-trail trail-2" />
      </div>

      <div className="container footer-content-container">
        {/* 1. MULTI-COLUMN FOOTER STRUCTURE */}
        <div className="footer-multi-grid">
          {/* COLUMN 1: PERSONAL BRAND */}
          <div className="footer-col footer-col-brand">
            <div className="footer-brand-header">
              <div className="footer-brand-badge" aria-hidden="true">
                <span>S</span>
              </div>
              <div className="footer-brand-info">
                <span className="footer-brand-name">{contactInfo.name}</span>
                <span className="footer-brand-role">{contactInfo.role}</span>
              </div>
            </div>

            <div className="footer-gold-accent-line" />

            <p className="footer-brand-tagline">
              Building modern digital experiences with clean code and creative ideas.
            </p>

            <div className="footer-brand-meta">
              <div className="footer-meta-item">
                <MapPin size={13} className="footer-meta-icon" />
                <span>{contactInfo.location}</span>
              </div>
              <a href={`mailto:${contactInfo.email}`} className="footer-meta-item link-item">
                <Mail size={13} className="footer-meta-icon" />
                <span>{contactInfo.email}</span>
              </a>
              <a href={`tel:${contactInfo.phone}`} className="footer-meta-item link-item">
                <Phone size={13} className="footer-meta-icon" />
                <span>+91 {contactInfo.phone}</span>
              </a>
            </div>
          </div>

          {/* COLUMN 2: QUICK NAVIGATION */}
          <div className="footer-col footer-col-nav">
            <h4 className="footer-col-title">Quick Navigation</h4>
            <ul className="footer-nav-list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="footer-nav-link"
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: TECHNOLOGIES */}
          <div className="footer-col footer-col-tech">
            <h4 className="footer-col-title">Technologies</h4>
            <div className="footer-tech-compact-grid">
              {technologies.map((tech) => (
                <span key={tech} className="footer-tech-badge">
                  <span className="tech-badge-dot" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* COLUMN 4: CONNECT WITH ME */}
          <div className="footer-col footer-col-connect">
            <h4 className="footer-col-title">Connect With Me</h4>
            <p className="footer-connect-desc">
              Open for professional opportunities, collaborative ideas, and engineering queries.
            </p>
            <div className="footer-social-circular-row">
              {socialLinks.map((s) => {
                const Icon = socialIconMap[s.name] || GithubIcon;
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-circular-btn"
                    aria-label={`${contactInfo.name} on ${s.name}`}
                  >
                    <Icon size={17} />
                  </a>
                );
              })}

              <a
                href={`mailto:${contactInfo.email}`}
                className="footer-circular-btn"
                aria-label={`Send email to ${contactInfo.email}`}
              >
                <Mail size={17} />
              </a>

              <a
                href={`tel:${contactInfo.phone}`}
                className="footer-circular-btn"
                aria-label={`Call ${contactInfo.phone}`}
              >
                <Phone size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* 4. FOOTER BOTTOM BAR */}
        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            &copy; {currentYear} {contactInfo.name}. All Rights Reserved.
          </p>

          <p className="footer-passion-text">
            <Sparkles size={13} className="passion-icon" />
            <span>Designed & Developed with passion.</span>
          </p>

          <button
            type="button"
            className="footer-back-to-top-circular"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
