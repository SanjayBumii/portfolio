import React from 'react';
import { whyMeData } from '../data/whyMe';
import { Sparkles, Workflow, CheckCircle2, TrendingUp, ThumbsUp } from 'lucide-react';

const whyMeIconMap = {
  Sparkles: Sparkles,
  Workflow: Workflow,
  CheckCircle2: CheckCircle2,
  TrendingUp: TrendingUp,
};

const WhyMe = () => {
  return (
    <section className="section" style={{ paddingTop: '30px', paddingBottom: '70px' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <ThumbsUp size={14} />
            <span>Developer Strengths</span>
          </div>
          <h2 className="section-title">
            Why Work <span className="gradient-text">With Me</span>
          </h2>
          <p className="section-subtitle">
            Core principles and technical work ethics that drive reliability, clean code, and
            successful project deliveries.
          </p>
        </div>

        <div className="whyme-grid">
          {whyMeData.map((item) => {
            const IconComponent = whyMeIconMap[item.iconName] || Sparkles;
            return (
              <div key={item.id} className="glass-card whyme-card">
                <div className="whyme-card-top">
                  <div className="whyme-icon-box">
                    <IconComponent size={22} />
                  </div>
                  <span className="whyme-metric">{item.metric}</span>
                </div>

                <h3 className="whyme-title">{item.title}</h3>
                <p className="whyme-desc">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyMe;
