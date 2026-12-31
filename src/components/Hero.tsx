import React from 'react';
import { Shield, Award, Terminal, MapPin, Mail, ArrowRight, Download, Sparkles, CheckCircle2, Lock, Cloud } from 'lucide-react';
import { PERSONAL_INFO, CERTIFICATIONS } from '../data/portfolioData';

interface HeroProps {
  darkMode: boolean;
  onOpenResume: () => void;
  onOpenAiChat: () => void;
}

export const Hero: React.FC<HeroProps> = ({ darkMode, onOpenResume, onOpenAiChat }) => {
  return (
    <section id="about" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background Cyber Grid Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: darkMode
              ? 'radial-gradient(#c5a059 1px, transparent 1px), radial-gradient(#d4b46a 1px, transparent 1px)'
              : 'radial-gradient(#a8843e 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            backgroundPosition: '0 0, 16px 16px',
          }}
        />
      </div>

      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#c5a059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#e5c158]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Intro Text */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Hiring Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#c5a059]/10 border border-[#c5a059]/35 text-[#d4b46a]">
              <span className="w-2 h-2 rounded-full bg-[#e5c158] animate-ping" />
              <span>Seeking Cybersecurity Analyst & Security Engineer Roles</span>
            </div>

            {/* Title & Name */}
            <div className="space-y-2">
              <h1 className={`text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight ${darkMode ? 'text-neutral-100' : 'text-stone-900'}`}>
                Akash <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4b46a] via-[#f3e098] to-[#c5a059]">Kodamala</span>
              </h1>
              <p className={`text-lg sm:text-xl font-mono font-semibold ${darkMode ? 'text-[#d4b46a]' : 'text-[#8c6b2d]'}`}>
                {PERSONAL_INFO.title}
              </p>
            </div>

            {/* Certification Badges Bar */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold border transition-all ${
                    darkMode
                      ? 'bg-[#141414] border-[#c5a059]/30 text-[#d4b46a] shadow-sm shadow-black/50'
                      : 'bg-[#c5a059]/10 border-[#c5a059]/30 text-[#8c6b2d]'
                  }`}
                >
                  <Award className="w-3.5 h-3.5 text-[#e5c158]" />
                  <span>{cert.acronym}</span>
                  <span className="text-[10px] opacity-75">Certified</span>
                </div>
              ))}
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono border ${darkMode ? 'bg-[#141414] border-[#2a2318] text-neutral-300' : 'bg-stone-100 border-stone-200 text-stone-700'}`}>
                <Cloud className="w-3.5 h-3.5 text-[#d4b46a]" />
                <span>Azure & GCP</span>
              </div>
            </div>

            {/* Concise Bio */}
            <p className={`text-base sm:text-lg leading-relaxed max-w-2xl ${darkMode ? 'text-neutral-300' : 'text-stone-600'}`}>
              Passionate Cybersecurity Professional with an <strong className={darkMode ? 'text-neutral-100' : 'text-stone-900'}>MS in Cybersecurity from Saint Peter’s University (May 2025)</strong>. Certified in <strong className="text-[#d4b46a]">OSCP, PNPT, and CEH</strong>. Hands-on expertise in penetration testing, threat analysis, Splunk SIEM, Snort IDS, and cloud infrastructure security.
            </p>

            {/* Location & Quick Contact */}
            <div className={`flex flex-wrap items-center gap-4 text-xs font-mono ${darkMode ? 'text-neutral-400' : 'text-stone-500'}`}>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#c5a059]" />
                <span>Jersey City, NJ (NYC Metro Area)</span>
              </div>
              <span className="hidden sm:inline">•</span>
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-[#c5a059]" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline hover:text-[#d4b46a]">
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#terminal"
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#c5a059] via-[#d4b46a] to-[#c5a059] text-black hover:brightness-110 transition-all shadow-lg shadow-[#c5a059]/20 active:scale-95"
              >
                <Terminal className="w-4 h-4" />
                <span>Launch Interactive Lab</span>
              </a>

              <button
                onClick={onOpenResume}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs sm:text-sm font-semibold border transition-all ${
                  darkMode
                    ? 'bg-[#141414] border-[#c5a059]/30 text-[#d4b46a] hover:border-[#c5a059] hover:bg-[#1a1a1a]'
                    : 'bg-white border-[#c5a059]/40 text-[#8c6b2d] hover:bg-[#c5a059]/10'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={onOpenAiChat}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs sm:text-sm font-medium border transition-all ${
                  darkMode
                    ? 'bg-[#0a0a0a] border-[#2a2318] text-neutral-300 hover:border-[#c5a059]/50 hover:text-[#d4b46a]'
                    : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#c5a059]" />
                <span>Ask AI Recruiter</span>
              </button>
            </div>

          </div>

          {/* Right Card / Interactive Terminal Snippet / Security Matrix Box */}
          <div className="lg:col-span-5">
            <div className={`rounded-2xl p-6 border shadow-2xl relative overflow-hidden transition-all ${
              darkMode
                ? 'bg-[#141414] border-[#2a2318] shadow-black/80 text-neutral-100'
                : 'bg-neutral-950 border-stone-800 text-neutral-100'
            }`}>
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#2a2318] mb-4 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-[#c5a059]/80" />
                  <span className="ml-2 text-neutral-400">akash@cyber-sec-lab:~</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#d4b46a] text-[11px]">
                  <Lock className="w-3 h-3" />
                  <span>SECURE_SESSION</span>
                </div>
              </div>

              {/* Terminal Bio Preview */}
              <div className="font-mono text-xs space-y-3 leading-relaxed">
                <div>
                  <span className="text-[#c5a059]">$</span> <span className="text-[#d4b46a]">cat /etc/profile/akash.json</span>
                </div>
                <div className="p-3.5 rounded-lg bg-[#0a0a0a] border border-[#2a2318] text-neutral-300 space-y-1.5 overflow-x-auto text-[11px]">
                  <div><span className="text-[#c5a059]">"degree"</span>: <span className="text-[#f3e098]">"MS Cybersecurity (Saint Peter's Univ)"</span>,</div>
                  <div><span className="text-[#c5a059]">"certifications"</span>: [<span className="text-[#d4b46a]">"OSCP"</span>, <span className="text-[#d4b46a]">"PNPT"</span>, <span className="text-[#d4b46a]">"CEH"</span>],</div>
                  <div><span className="text-[#c5a059]">"key_tools"</span>: [<span className="text-[#e5c158]">"Nmap"</span>, <span className="text-[#e5c158]">"Burp Suite"</span>, <span className="text-[#e5c158]">"Splunk"</span>, <span className="text-[#e5c158]">"Snort"</span>],</div>
                  <div><span className="text-[#c5a059]">"cloud_platforms"</span>: [<span className="text-[#d4b46a]">"Azure"</span>, <span className="text-[#d4b46a]">"Google Cloud"</span>],</div>
                  <div><span className="text-[#c5a059]">"status"</span>: <span className="text-[#f3e098]">"Open for Cybersecurity Analyst Opportunities"</span></div>
                </div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="p-3 rounded-xl bg-[#0a0a0a] border border-[#c5a059]/25 text-center">
                    <div className="text-xl font-bold text-[#d4b46a] font-mono">3+</div>
                    <div className="text-[10px] text-neutral-400 uppercase tracking-wider mt-0.5">Global Certs</div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#0a0a0a] border border-[#c5a059]/25 text-center">
                    <div className="text-xl font-bold text-[#f3e098] font-mono">MS 2025</div>
                    <div className="text-[10px] text-neutral-400 uppercase tracking-wider mt-0.5">Saint Peter's</div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-neutral-400">
                  <span className="flex items-center gap-1 text-[#d4b46a]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                    Background Check & Clearance Ready
                  </span>
                  <a href="#certifications" className="text-[#d4b46a] hover:underline flex items-center gap-1">
                    Verify Certs <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
