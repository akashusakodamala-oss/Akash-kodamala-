import React, { useState, useEffect } from 'react';
import { Shield, FileText, Bot, Menu, X, Sun, Moon, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenAiChat: () => void;
  onOpenResume: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  onOpenAiChat,
  onOpenResume,
  activeSection
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Skills & Tools', href: '#skills' },
    { name: 'Interactive Lab', href: '#terminal' },
    { name: 'Case Studies', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#c5a059]/25 shadow-lg shadow-black/80'
            : 'bg-white/90 backdrop-blur-md border-b border-stone-200 shadow-sm'
          : darkMode
          ? 'bg-[#0a0a0a]/70 backdrop-blur-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Brand */}
          <a
            href="#about"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#c5a059] to-[#a8843e] text-black font-mono font-black text-lg shadow-md shadow-[#c5a059]/20 group-hover:scale-105 transition-transform">
              AK
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#e5c158] rounded-full border-2 border-[#0a0a0a] animate-pulse" />
            </div>
            <div>
              <div className={`font-mono font-bold text-base tracking-tight transition-colors ${darkMode ? 'text-neutral-100 group-hover:text-[#d4b46a]' : 'text-stone-900 group-hover:text-[#a8843e]'}`}>
                Akash Kodamala
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#c5a059] font-medium">
                <Shield className="w-3 h-3" />
                <span>OSCP • PNPT • CEH</span>
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-xs xl:text-sm font-medium transition-colors ${
                    isActive
                      ? darkMode
                        ? 'text-[#d4b46a] bg-[#c5a059]/15 border border-[#c5a059]/35'
                        : 'text-[#a8843e] bg-[#c5a059]/10 border border-[#c5a059]/30'
                      : darkMode
                      ? 'text-neutral-300 hover:text-[#d4b46a] hover:bg-[#161616]'
                      : 'text-stone-600 hover:text-[#a8843e] hover:bg-stone-100'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-2 sm:gap-3">
            {/* AI Career Assistant Button */}
            <button
              onClick={onOpenAiChat}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all shadow-sm ${
                darkMode
                  ? 'bg-[#141414] text-[#d4b46a] border border-[#c5a059]/30 hover:border-[#c5a059] hover:shadow-[#c5a059]/20'
                  : 'bg-[#c5a059]/10 text-[#8c6b2d] border border-[#c5a059]/30 hover:bg-[#c5a059]/20'
              }`}
              title="Ask AI questions about Akash's experience"
            >
              <Bot className="w-4 h-4 text-[#c5a059] animate-bounce" />
              <span>Ask AI Recruiter</span>
            </button>

            {/* Resume Modal Button */}
            <button
              onClick={onOpenResume}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                darkMode
                  ? 'bg-gradient-to-r from-[#c5a059] to-[#d4b46a] hover:brightness-110 text-black shadow-md shadow-[#c5a059]/20'
                  : 'bg-[#a8843e] hover:bg-[#8c6b2d] text-white shadow-sm'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            {/* Dark / Light Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'bg-slate-900 text-slate-300 hover:text-amber-400 hover:bg-slate-800'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg ${darkMode ? 'bg-slate-900 text-slate-300' : 'bg-slate-100 text-slate-700'}`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${darkMode ? 'bg-slate-900 text-slate-200' : 'bg-slate-100 text-slate-800'}`}
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`sm:hidden border-b transition-all ${darkMode ? 'bg-[#0a0a0a] border-[#c5a059]/30 text-neutral-200' : 'bg-white border-stone-200 text-stone-800'}`}>
          <div className="px-4 pt-2 pb-6 space-y-2">
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#2a2318]">
              <span className="text-xs font-mono text-[#d4b46a] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" /> Available for Hire
              </span>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-sm font-medium ${
                  darkMode ? 'hover:bg-[#161616] text-neutral-200 hover:text-[#d4b46a]' : 'hover:bg-stone-100 text-stone-700'
                }`}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAiChat();
                }}
                className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-medium ${
                  darkMode ? 'bg-[#141414] border border-[#c5a059]/40 text-[#d4b46a]' : 'bg-[#c5a059]/10 text-[#8c6b2d]'
                }`}
              >
                <Bot className="w-4 h-4 text-[#c5a059]" />
                <span>Ask AI Recruiter Bot</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-semibold bg-gradient-to-r from-[#c5a059] to-[#d4b46a] text-black"
              >
                <FileText className="w-4 h-4" />
                <span>View & Print Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
