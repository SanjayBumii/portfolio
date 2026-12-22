import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { contactInfo, socialLinks } from '../data/socialLinks';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const socialIconMap = {
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const validate = () => {
    const errs = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      errs.name = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    if (!formData.subject.trim()) {
      errs.subject = 'Please specify a subject.';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please provide a message.';
    } else if (formData.message.trim().length < 15) {
      errs.message = 'Message must be at least 15 characters long.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!validate()) {
      setStatusMessage({
        type: 'error',
        text: 'Please check the highlighted fields above.',
      });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setStatusMessage({
        type: 'success',
        text: 'Thank you for your message! (Note: This is a frontend demo form; your message has been validated successfully.)',
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 800);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Mail size={14} />
            <span>Direct Inquiries</span>
          </div>
          <h2 className="section-title">
            Let's Build <span className="gradient-text">Something Together.</span>
          </h2>
          <p className="section-subtitle">
            I'm open to opportunities, collaborations and exciting web development projects.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Exact Contact Details from Resume */}
          <motion.div
            className="glass-card contact-info-panel"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="contact-availability-badge">
              <span className="availability-dot" />
              <span>{contactInfo.availability}</span>
            </div>

            <div className="contact-channels">
              {/* Email */}
              <motion.div
                className="contact-item"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ x: 4 }}
              >
                <div className="contact-icon-box">
                  <Mail size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-item-label">Direct Email</span>
                  <div className="contact-item-value">
                    <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                  </div>
                </div>
              </motion.div>

              {/* Phone */}
              <motion.div
                className="contact-item"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ x: 4 }}
              >
                <div className="contact-icon-box">
                  <Phone size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-item-label">Phone Contact</span>
                  <div className="contact-item-value">
                    <a href={`tel:${contactInfo.phone}`}>+91 {contactInfo.phone}</a>
                  </div>
                </div>
              </motion.div>

              {/* Location */}
              <motion.div
                className="contact-item"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ x: 4 }}
              >
                <div className="contact-icon-box">
                  <MapPin size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-item-label">Permanent Location</span>
                  <div className="contact-item-value" style={{ fontSize: '0.94rem', lineHeight: '1.5' }}>
                    {contactInfo.location}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Social Links: GitHub & LinkedIn only */}
            <div className="contact-social-section">
              <h4 className="social-heading">Professional Networks</h4>
              <div className="social-links-list">
                {socialLinks.map((social, sIdx) => {
                  const IconComponent = socialIconMap[social.iconName] || GithubIcon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link-pill"
                      aria-label={`Visit Sanjay S on ${social.name}`}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.42, delay: 0.28 + sIdx * 0.08 }}
                      whileHover={{ y: -3, x: 4, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="social-pill-left">
                        <IconComponent size={18} color="#B6FF00" />
                        <span>{social.name}</span>
                      </div>
                      <span className="social-placeholder-tag">{social.displayUrl}</span>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Floating-Label Form with Validation */}
          <motion.div
            className="glass-card contact-form-card"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="form-header-note">
              <Info size={15} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle', color: '#B6FF00' }} />
              <span>Frontend validated submission form. Send a direct inquiry.</span>
            </div>

            {statusMessage && (
              <div
                className={`form-alert ${
                  statusMessage.type === 'success' ? 'alert-success' : 'alert-error'
                }`}
                role="alert"
                style={{ marginBottom: '20px' }}
              >
                {statusMessage.type === 'success' ? (
                  <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
                ) : (
                  <AlertCircle size={20} style={{ flexShrink: 0 }} />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    <span>Full Name</span>
                    <span className="required-asterisk">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    placeholder="e.g. Hiring Manager / Tech Lead"
                    value={formData.name}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <span className="form-error-msg">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    <span>Email Address</span>
                    <span className="required-asterisk">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder="e.g. recruiter@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <span className="form-error-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  <span>Subject</span>
                  <span className="required-asterisk">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  className={`form-input ${errors.subject ? 'error' : ''}`}
                  placeholder="e.g. MERN Stack Developer Interview / Project Collaboration"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={!!errors.subject}
                />
                {errors.subject && <span className="form-error-msg">{errors.subject}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  <span>Message</span>
                  <span className="required-asterisk">* (minimum 15 characters)</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`form-textarea ${errors.message ? 'error' : ''}`}
                  placeholder="Tell me about the role, project, or requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={!!errors.message}
                />
                {errors.message && <span className="form-error-msg">{errors.message}</span>}
              </div>

              <motion.button
                type="submit"
                className="btn btn-primary form-btn-submit"
                disabled={isSubmitting}
                id="btn-send-message"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              >
                {isSubmitting ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
