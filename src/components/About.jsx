import React from 'react';
import { motion } from 'framer-motion';
import { contactInfo } from '../data/socialLinks';
import { GraduationCap, Layers, Compass, MapPin, CheckCircle2, UserCheck } from 'lucide-react';

const factualPanels = [
  {
    label: 'ROLE',
    value: 'MERN Stack Developer',
    detail: 'Full-Stack JavaScript Engineering',
    icon: Layers,
    accent: '#B6FF00',
  },
  {
    label: 'EDUCATION',
    value: 'BCA',
    detail: 'Bachelor of Computer Applications',
    icon: GraduationCap,
    accent: '#B6FF00',
  },
  {
    label: 'SPECIALIZATION',
    value: 'Full Stack Web Development',
    detail: 'Responsive UI & Scalable APIs',
    icon: Compass,
    accent: '#6BA7E8',
  },
  {
    label: 'LOCATION',
    value: 'Karur, Tamil Nadu',
    detail: 'Tamil Nadu, India',
    icon: MapPin,
    accent: '#B6FF00',
  },
];

const coreStrengths = [
  'Full-Stack MERN Architecture',
  'Responsive Interface Design',
  'RESTful API Engineering',
  'MongoDB Schema Modeling',
  'Problem Solving & Logic',
  'Continuous Technical Learning',
];

const lineVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-badge">
            <span className="dot" />
            <span>Profile Overview</span>
          </div>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            A verified look at my academic foundation, technical competencies, and passion for web development.
          </p>
        </motion.div>

        <div className="about-grid">
          {/* Left: Professional Summary Card with Line-by-Line Reveal */}
          <motion.div
            className="glass-card about-text-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="about-intro-badge"
              custom={0}
              variants={lineVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <UserCheck size={16} />
              <span>Professional Summary</span>
            </motion.div>

            <div className="about-paragraphs">
              <motion.p
                className="summary-quote"
                custom={1}
                variants={lineVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                "{contactInfo.summary}"
              </motion.p>
              <motion.p
                custom={2}
                variants={lineVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                My development workflow centers around building clean, maintainable, and user-centric
                digital solutions. From designing intuitive component hierarchies in React to configuring
                robust routing with Express and managing structured document data in MongoDB, I focus on
                delivering reliable full-stack applications.
              </motion.p>
            </div>

            <div className="about-highlight-chips">
              {coreStrengths.map((item, idx) => (
                <motion.div
                  key={item}
                  className="chip-item"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.2 + idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -2, scale: 1.03 }}
                >
                  <CheckCircle2 size={14} color="#B6FF00" />
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Staggered Information Cards */}
          <div className="about-cards-grid">
            {factualPanels.map((panel, idx) => {
              const Icon = panel.icon;
              return (
                <motion.div
                  key={panel.label}
                  className="glass-card info-card"
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.52,
                    delay: idx * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="info-card-header">
                    <span className="info-card-label">{panel.label}</span>
                    <motion.div
                      className="info-card-icon"
                      style={{
                        background: `${panel.accent}18`,
                        borderColor: `${panel.accent}40`,
                        color: panel.accent,
                      }}
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        duration: 4.5 + idx * 0.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <Icon size={20} />
                    </motion.div>
                  </div>
                  <div>
                    <div className="info-card-value">{panel.value}</div>
                    <div className="info-card-sub">{panel.detail}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
