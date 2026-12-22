import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileDown } from 'lucide-react';
import { contactInfo, socialLinks } from '../data/socialLinks';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const socialIconMap = {
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
};

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certificate' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'skills',
      'projects',
      'education',
      'certificate',
      'resume',
      'contact',
    ];

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-28% 0px -56% 0px',
      threshold: 0,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        className={`navbar ${isScrolled ? 'scrolled' : ''}`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container navbar-inner">
          {/* Brand */}
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => handleLinkClick(e, '#home')}
            aria-label="Sanjay S - Home"
          >
            <div className="brand-icon">
              <span>S</span>
            </div>
            <div className="brand-text">
              <span className="brand-name">{contactInfo.name}</span>
              <span className="brand-role">MERN Developer</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation">
            <ul className="nav-menu">
              {navItems.map((item) => {
                const id = item.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <li key={item.label} className="nav-menu-item">
                    <a
                      href={item.href}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      onClick={(e) => handleLinkClick(e, item.href)}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          className="nav-active-indicator"
                          layoutId="navActiveIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Social Icons + Resume Button */}
          <div className="nav-actions">
            <div className="nav-social-group">
              {socialLinks.map((social) => {
                const IconComponent = socialIconMap[social.iconName] || GithubIcon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-social-btn"
                    aria-label={`${contactInfo.name} on ${social.name}`}
                    title={social.name}
                  >
                    <IconComponent size={16} />
                  </a>
                );
              })}
            </div>

            <motion.button
              type="button"
              className="btn-resume-nav"
              onClick={onOpenResume}
              aria-label="View and download resume"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <FileDown size={15} />
              <span>CV</span>
            </motion.button>

            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-drawer open"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="mobile-nav-list">
              {navItems.map((item, idx) => {
                const id = item.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035, duration: 0.22 }}
                  >
                    <a
                      href={item.href}
                      className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                      onClick={(e) => handleLinkClick(e, item.href)}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mobile-social-row">
              {socialLinks.map((social) => {
                const IconComponent = socialIconMap[social.iconName] || GithubIcon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <IconComponent size={16} />
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>

            <div className="mobile-drawer-actions">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
              >
                <FileDown size={17} />
                <span>View / Download Resume</span>
              </button>
              <a
                href="#contact"
                className="btn btn-primary"
                onClick={(e) => handleLinkClick(e, '#contact')}
              >
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
