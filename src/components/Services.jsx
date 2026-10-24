import React from 'react';
import { servicesData } from '../data/services';
import { Layers, Layout, Server, Database, Smartphone, Wrench } from 'lucide-react';

const serviceIconMap = {
  Layers: Layers,
  Layout: Layout,
  Server: Server,
  Database: Database,
  Smartphone: Smartphone,
};

const Services = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Wrench size={14} />
            <span>Development Services</span>
          </div>
          <h2 className="section-title">
            What I Can <span className="gradient-text">Build</span>
          </h2>
          <p className="section-subtitle">
            Comprehensive web engineering solutions delivering clean, performant, and
            production-ready digital products.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service) => {
            const IconComponent = serviceIconMap[service.iconName] || Layers;
            return (
              <div key={service.id} className="glass-card service-card">
                <div className="service-icon-box">
                  <IconComponent size={24} />
                </div>

                <span className="service-tag">{service.tag}</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>

                <ul className="service-deliverables">
                  {service.deliverables.map((item) => (
                    <li key={item} className="service-deliverable-item">
                      <span className="service-deliverable-dot" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
