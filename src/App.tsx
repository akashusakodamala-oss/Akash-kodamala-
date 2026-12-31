import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Certifications } from './components/Certifications';
import { SkillMatrix } from './components/SkillMatrix';
import { CyberTerminal } from './components/CyberTerminal';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AiAssistantModal } from './components/AiAssistantModal';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('about');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'certifications', 'skills', 'terminal', 'projects', 'education', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      darkMode ? 'bg-[#0a0a0a] text-neutral-100 selection:bg-[#c5a059] selection:text-black' : 'bg-stone-50 text-stone-900 selection:bg-[#c5a059]/30'
    }`}>
      
      {/* Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenAiChat={() => setIsAiModalOpen(true)}
        onOpenResume={() => setIsResumeModalOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          darkMode={darkMode}
          onOpenResume={() => setIsResumeModalOpen(true)}
          onOpenAiChat={() => setIsAiModalOpen(true)}
        />

        <Certifications darkMode={darkMode} />

        <SkillMatrix darkMode={darkMode} />

        <CyberTerminal darkMode={darkMode} />

        <Projects darkMode={darkMode} />

        <Education darkMode={darkMode} />

        <Contact darkMode={darkMode} />
      </main>

      {/* Footer */}
      <Footer
        darkMode={darkMode}
        onOpenAiChat={() => setIsAiModalOpen(true)}
      />

      {/* Gemini AI Recruiter Assistant Modal */}
      <AiAssistantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        darkMode={darkMode}
      />

      {/* Printable / Viewable Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        darkMode={darkMode}
      />

    </div>
  );
}
