import React, { useState } from 'react';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import BackgroundBlobs from './components/BackgroundBlobs';
import SectionDivider from './components/SectionDivider';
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
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="app-wrapper">
      {/* Scroll Progress Bar at the top */}
      <ScrollProgress />

      {/* Interactive Custom Cursor (auto-disabled on touch/mobile) */}
      <CustomCursor />

      {/* Ambient animated luxury background & spotlight */}
      <BackgroundBlobs />

      {/* Sticky Glass Navbar */}
      <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Main Content Sections */}
      <main id="main-content">
        <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
        <SectionDivider />

        <About />
        <SectionDivider />

        <TechStack />
        <SectionDivider />

        <Skills />
        <SectionDivider />

        <Projects />
        <SectionDivider />

        <Services />
        <SectionDivider />

        <WhyMe />
        <SectionDivider />

        <Experience />
        <SectionDivider />

        <Education />
        <SectionDivider />

        <Certifications />
        <SectionDivider />

        <Languages />
        <SectionDivider />

        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Viewer & Download Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}

export default App;
