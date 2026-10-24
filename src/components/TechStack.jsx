import React from 'react';
import { mernStackFlow } from '../data/skills';
import { Database, Server, Atom, Terminal, ArrowRight, Zap, ArrowDown } from 'lucide-react';

const iconMap = {
  MongoDB: Database,
  'Express.js': Server,
  'React.js': Atom,
  'Node.js': Terminal,
};

const TechStack = () => {
  return (
    <section className="section" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Zap size={14} />
            <span>Connected Pipeline</span>
          </div>
          <h2 className="section-title">
            MY TECH <span className="gradient-text">STACK</span>
          </h2>
          <p className="section-subtitle">
            An integrated full-cycle JavaScript architecture flowing seamlessly from data persistence to reactive client UI.
          </p>
        </div>

        <div className="techstack-flow-wrapper">
          <div className="techstack-flow-grid">
            {mernStackFlow.map((item, idx) => {
              const IconComponent = iconMap[item.name] || Database;
              const isLast = idx === mernStackFlow.length - 1;

              return (
                <React.Fragment key={item.name}>
                  <div className="glass-card mern-flow-card">
                    <div className="flow-step-badge">{item.step}</div>

                    <div
                      className="mern-flow-icon"
                      style={{
                        background: `${item.color}15`,
                        borderColor: `${item.color}40`,
                        color: item.color,
                        boxShadow: `0 0 20px ${item.color}25`,
                      }}
                    >
                      <IconComponent size={26} />
                    </div>

                    <h3 className="mern-flow-name">{item.name}</h3>
                    <span className="mern-flow-role">{item.role}</span>
                    <p className="mern-flow-desc">{item.description}</p>
                  </div>

                  {!isLast && (
                    <div className="flow-connector" aria-hidden="true">
                      <div className="flow-connector-line" />
                      <div className="flow-connector-arrow">
                        <ArrowRight size={18} className="arrow-horizontal" />
                        <ArrowDown size={18} className="arrow-vertical" />
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
