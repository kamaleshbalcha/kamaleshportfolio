import React, { useEffect, useState } from 'react';
import WelcomeCurtain from './components/WelcomeCurtain';
import Motion3DLayer from './components/Motion3DLayer';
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

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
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
    <>
      <WelcomeCurtain />

      <div className="studio-bg" aria-hidden="true">
        <div className="studio-orb studio-orb--one" />
        <div className="studio-orb studio-orb--two" />
      </div>

      <Motion3DLayer />

      <div className="app-shell">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <AboutSection onOpenResume={() => setResumeOpen(true)} />
          <EducationSection />
          <InternshipsSection />
          <ProjectStudio onSelectProject={(p) => setSelectedProject(p)} />
          <SkillsMatrix />
          <CertificationsVault />
          <ContactComposer onOpenResume={() => setResumeOpen(true)} />
        </main>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <WorkLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
