import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ScrollProgress from './components/ScrollProgress';
import BackgroundBlobs from './components/BackgroundBlobs';
import SectionDivider from './components/SectionDivider';
import Reveal from './components/Reveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import WhyMe from './components/WhyMe';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Languages from './components/Languages';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-wrapper">
        {/* Scroll Progress Bar */}
        <ScrollProgress />

        {/* Editorial #0B0B0C + #093E78 + Lime Green Ambient Background */}
        <BackgroundBlobs />

        {/* Sticky Glass Navbar */}
        <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

        {/* Main Content Sections */}
        <main id="main-content">
          <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
          <SectionDivider label="01 / ABOUT" />

          <Reveal>
            <About />
          </Reveal>
          <SectionDivider label="02 / STACK" />

          <Reveal>
            <TechStack />
          </Reveal>
          <SectionDivider label="03 / SKILLS" />

          <Skills />
          <SectionDivider label="04 / WORK" />

          <Projects />
          <SectionDivider label="05 / SERVICES" />

          <Reveal>
            <Services />
          </Reveal>
          <SectionDivider label="06 / FOCUS" />

          <Reveal>
            <WhyMe />
          </Reveal>
          <SectionDivider label="07 / PATH" />

          <Reveal>
            <Experience />
          </Reveal>
          <SectionDivider label="08 / EDU" />

          <Reveal>
            <Education />
          </Reveal>
          <SectionDivider label="09 / CERT" />

          <Reveal>
            <Certifications />
          </Reveal>
          <SectionDivider label="10 / LANG" />

          <Reveal>
            <Languages />
          </Reveal>
          <SectionDivider label="11 / CV" />

          <ResumeSection onOpenResume={() => setIsResumeModalOpen(true)} />
          <SectionDivider label="12 / CONTACT" />

          <Reveal>
            <Contact />
          </Reveal>
        </main>

        {/* Footer */}
        <Footer />

        {/* Resume Viewer & Download Modal */}
        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
