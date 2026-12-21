import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CareerSection } from './components/CareerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import type { ProjectDetail } from './types/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#F5F4F0] text-[#111111]">
        <Navbar />
        <main className="w-full">
          <Hero onSelectProject={setSelectedProject} />
          <AboutSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <SkillsSection />
          <CareerSection />
          <ContactSection />
        </main>
        <Footer />
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
