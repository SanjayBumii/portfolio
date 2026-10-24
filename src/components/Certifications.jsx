import React, { useState } from 'react';
import { certificationsData } from '../data/certifications';
import { Award, ShieldCheck, CheckCircle2, Sparkles, FileBadge } from 'lucide-react';

const Certifications = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: (y / (rect.height / 2)) * -6,
      y: (x / (rect.width / 2)) * 6,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="certificate" className="section" style={{ paddingTop: '50px', paddingBottom: '70px' }}>
      <div className="container">
        <div className="section-header">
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
        </div>

        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="glass-card cert-card-luxury interactive-target"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div className="cert-luxury-top">
                <div className="cert-seal-box">
                  <FileBadge size={32} color="#f59e0b" />
                </div>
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
                      <li key={i} className="cert-bullet-item">
                        <CheckCircle2 size={14} color="#f59e0b" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="cert-luxury-footer">
                <div className="cert-signature-seal">
                  <Sparkles size={16} color="#8b5cf6" />
                  <span>Vinsup Infotech • Coimbatore, India</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
