import React from 'react';
import { Shield, Award, ArrowUp, Bot, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  darkMode: boolean;
  onOpenAiChat: () => void;
}

export const Footer: React.FC<FooterProps> = ({ darkMode, onOpenAiChat }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t font-mono text-xs transition-colors ${
      darkMode ? 'bg-[#0a0a0a] border-[#2a2318] text-neutral-400' : 'bg-stone-100 border-stone-200 text-stone-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between pb-8 border-b border-[#2a2318]">
          
          {/* Left Brand info */}
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center gap-2 text-neutral-100 font-bold text-base">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#c5a059] to-[#d4b46a] text-black flex items-center justify-center font-black text-xs">
                AK
              </div>
              <span>{PERSONAL_INFO.name}</span>
            </div>
            <p className="text-xs text-neutral-400">
              {PERSONAL_INFO.title}
            </p>
            <div className="flex items-center gap-2 text-[11px] text-[#d4b46a] pt-1">
              <Shield className="w-3.5 h-3.5" />
              <span>OSCP Certified • PNPT Certified • CEH Certified</span>
            </div>
          </div>

          {/* Center Quick Actions */}
          <div className="md:col-span-4 flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenAiChat}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors ${
                darkMode ? 'bg-[#141414] border-[#c5a059]/30 text-[#d4b46a] hover:border-[#c5a059]' : 'bg-white border-[#c5a059]/40 text-[#8c6b2d]'
              }`}
            >
              <Bot className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Ask AI Recruiter</span>
            </button>

            <a
              href="#terminal"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors ${
                darkMode ? 'bg-[#141414] border-[#2a2318] text-neutral-300 hover:text-white' : 'bg-white border-stone-200 text-stone-700'
              }`}
            >
              <span>CLI Lab</span>
            </a>
          </div>

          {/* Right Scroll Top */}
          <div className="md:col-span-3 flex justify-start md:justify-end">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#141414] hover:bg-[#2a2318] text-neutral-200 border border-[#2a2318] transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4 text-[#c5a059]" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <div>
            © {new Date().getFullYear()} Akash Kodamala. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Crafted for Cybersecurity & Information Assurance</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
