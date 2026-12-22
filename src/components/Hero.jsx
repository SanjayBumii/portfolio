import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  FileDown,
  Send,
  Database,
  Server,
  Atom,
  Terminal,
  MapPin,
} from 'lucide-react';
import { contactInfo, socialLinks } from '../data/socialLinks';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const socialIconMap = {
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
};

const stackBlueprint = [
  { code: '01', name: 'MongoDB', layer: 'Database Layer', icon: Database },
  { code: '02', name: 'Express.js', layer: 'REST API Engine', icon: Server },
  { code: '03', name: 'React.js', layer: 'Interface Layer', icon: Atom },
  { code: '04', name: 'Node.js', layer: 'Server Runtime', icon: Terminal },
];

const nameLetters = ['S', 'A', 'N', 'J', 'A', 'Y'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: '105%' },
  visible: (i) => ({
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.62,
      delay: 0.12 + i * 0.055,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const Hero = ({ onOpenResume }) => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      {/* Subtle animated lime green ambient aura behind hero content */}
      <div className="hero-lime-aura" aria-hidden="true" />

      <div className="container">
        <div className="hero-editorial-grid">
          {/* Left Monumental Editorial Column */}
          <motion.div
            className="hero-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="hero-eyebrow" variants={itemVariants}>
              <span className="eyebrow-dot" />
              <span>PORTFOLIO // 2026</span>
              <span className="eyebrow-sep">|</span>
              <span className="eyebrow-location">
                <MapPin size={12} />
                <span>{contactInfo.shortLocation}</span>
              </span>
            </motion.div>

            {/* Staggered Masked Text Reveal for Name */}
            <h1 className="hero-monument-name" aria-label="SANJAY S">
              <span className="hero-name-word" aria-hidden="true">
                {nameLetters.map((char, idx) => (
                  <span key={`${char}-${idx}`} className="hero-letter-mask">
                    <motion.span
                      className="hero-letter"
                      custom={idx}
                      variants={letterVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      {char}
                    </motion.span>
                  </span>
                ))}
              </span>{' '}
              <span className="hero-letter-mask" aria-hidden="true">
                <motion.span
                  className="hero-letter hero-name-accent"
                  custom={nameLetters.length}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                >
                  S
                </motion.span>
              </span>
            </h1>

            {/* Smooth Upward Title Reveal */}
            <motion.div
              className="hero-role-bar"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.span
                className="hero-role-line"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center' }}
              />
              <h2 className="hero-role-title">Junior MERN Stack Developer</h2>
            </motion.div>

            <motion.p
              className="hero-tagline"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
            >
              &ldquo;I build modern, scalable and user-friendly web applications.&rdquo;
            </motion.p>

            <motion.p
              className="hero-intro"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.66, ease: [0.16, 1, 0.3, 1] }}
            >
              {contactInfo.summary}
            </motion.p>

            {/* Primary CTA Buttons with Spring Feedback */}
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.74, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.button
                type="button"
                className="btn btn-gold"
                onClick={() => scrollTo('projects')}
                id="btn-view-projects"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              >
                <span>View Projects</span>
                <ArrowRight size={17} />
              </motion.button>

              <motion.a
                href={contactInfo.resumePath}
                download="Sanjay_S_Resume.pdf"
                className="btn btn-primary"
                id="btn-download-resume"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              >
                <FileDown size={17} />
                <span>Download Resume</span>
              </motion.a>

              <motion.button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollTo('contact')}
                id="btn-contact-hero"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              >
                <Send size={15} />
                <span>Contact Me</span>
              </motion.button>
            </motion.div>

            {/* Real Social Profile Buttons */}
            <motion.div
              className="hero-profiles-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.84, ease: [0.16, 1, 0.3, 1] }}
            >
              {socialLinks.map((social) => {
                const IconComponent = socialIconMap[social.iconName] || GithubIcon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-profile-btn"
                    aria-label={`Visit ${contactInfo.name} on ${social.name}`}
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  >
                    <IconComponent size={16} />
                    <span>{social.name}</span>
                    <ArrowUpRight size={14} className="profile-arrow" />
                  </motion.a>
                );
              })}

              <motion.button
                type="button"
                className="hero-preview-trigger"
                onClick={onOpenResume}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                <span>Preview CV</span>
                <ArrowUpRight size={14} />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Asymmetrical Architectural Stack Panel with Subtle Float */}
          <motion.aside
            className="hero-blueprint-panel hero-panel-float"
            aria-label="MERN Stack Overview"
            initial={{ opacity: 0, x: 32, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.82, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="blueprint-corner corner-tl" aria-hidden="true" />
            <div className="blueprint-corner corner-br" aria-hidden="true" />

            <div className="blueprint-header">
              <span className="blueprint-tag">SYSTEM ARCHITECTURE</span>
              <span className="blueprint-status">
                <span className="status-dot-lime status-pulse" />
                <span>ACTIVE</span>
              </span>
            </div>

            <div className="blueprint-title-row">
              <h3 className="blueprint-title">MERN</h3>
              <span className="blueprint-sub">FULL-STACK ECOSYSTEM</span>
            </div>

            <div className="blueprint-stack-list">
              {stackBlueprint.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    className="blueprint-stack-row"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.44 + idx * 0.09,
                      duration: 0.48,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ x: 5 }}
                  >
                    <span className="stack-row-code">{item.code}</span>
                    <div className="stack-row-icon">
                      <Icon size={18} />
                    </div>
                    <div className="stack-row-info">
                      <span className="stack-row-name">{item.name}</span>
                      <span className="stack-row-layer">{item.layer}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="blueprint-metrics">
              <div className="metric-cell">
                <span className="metric-value">BCA</span>
                <span className="metric-label">2023–2026</span>
              </div>
              <div className="metric-divider" />
              <div className="metric-cell">
                <span className="metric-value">REST</span>
                <span className="metric-label">API &amp; Auth</span>
              </div>
              <div className="metric-divider" />
              <div className="metric-cell">
                <span className="metric-value">UI/UX</span>
                <span className="metric-label">Responsive</span>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default Hero;
