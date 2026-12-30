import React, { useEffect, useState } from 'react';
import WelcomeCurtain from './components/WelcomeCurtain';
import SpatialBackdrop from './components/SpatialBackdrop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import EducationSection from './components/EducationSection';
import InternshipsSection from './components/InternshipsSection';
import ProjectStudio from './components/ProjectStudio';
import SkillsMatrix from './components/SkillsMatrix';
import CertificationsVault from './components/CertificationsVault';
import ContactComposer from './components/ContactComposer';
import { ResumeModal, WorkLightboxModal } from './components/Modals';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [motionEnabled, setMotionEnabled] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMotionEnabled(false);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setResumeOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className={motionEnabled ? 'motion-live' : 'motion-calm'}>
      <WelcomeCurtain />
      <SpatialBackdrop motionEnabled={motionEnabled} />

      <div className="app-shell">
        <Navbar
          onOpenResume={() => setResumeOpen(true)}
          motionEnabled={motionEnabled}
          onToggleMotion={() => setMotionEnabled((m) => !m)}
        />

        <main className="spatial-main">
          <Hero
            onOpenResume={() => setResumeOpen(true)}
            motionEnabled={motionEnabled}
          />
          <AboutSection onOpenResume={() => setResumeOpen(true)} />
          <EducationSection />
          <InternshipsSection />
          <ProjectStudio onSelectProject={(p) => setSelectedProject(p)} />
          <SkillsMatrix motionEnabled={motionEnabled} />
          <CertificationsVault />
          <ContactComposer
            onOpenResume={() => setResumeOpen(true)}
            motionEnabled={motionEnabled}
          />
        </main>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <WorkLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
