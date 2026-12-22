import React from 'react';
import { languagesData } from '../data/languages';
import { Globe2, CheckCircle2 } from 'lucide-react';

const Languages = () => {
  return (
    <section className="section" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Globe2 size={14} />
            <span>Communication</span>
          </div>
          <h2 className="section-title">
            Spoken <span className="gradient-text">Languages</span>
          </h2>
          <p className="section-subtitle">
            Languages I use to communicate and collaborate within technical teams and client projects.
          </p>
        </div>

        <div className="languages-grid">
          {languagesData.map((item) => (
            <div key={item.language} className="glass-card language-card">
              <div className="language-card-top">
                <div className="language-icon-box">
                  <Globe2 size={22} />
                </div>
                <span className="badge badge-purple">{item.level}</span>
              </div>

              <h3 className="language-name">{item.language}</h3>
              <span className="language-proficiency">{item.proficiency}</span>
              <p className="language-type">{item.type}</p>

              <div className="language-footer">
                <CheckCircle2 size={15} color="#B6FF00" />
                <span>Verified Fluency</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;
