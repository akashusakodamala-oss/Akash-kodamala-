import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Cloud, Code, Search, Cpu, Check, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

interface SkillMatrixProps {
  darkMode: boolean;
}

export const SkillMatrix: React.FC<SkillMatrixProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-[#e5c158]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#c5a059]" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-[#d4b46a]" />;
      case 'Code':
        return <Code className="w-5 h-5 text-[#f3e098]" />;
      default:
        return <Cpu className="w-5 h-5 text-[#c5a059]" />;
    }
  };

  const currentCategory = SKILL_CATEGORIES[activeTab];

  // Filter skills across all categories if search query exists
  const filteredSkills = searchQuery.trim()
    ? SKILL_CATEGORIES.flatMap((cat) => cat.skills).filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : currentCategory.skills;

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#c5a059]/10 border border-[#c5a059]/35 text-[#d4b46a]">
              <Cpu className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Technical Stack & Cyber Tooling</span>
            </div>
            <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${darkMode ? 'text-neutral-100' : 'text-stone-900'}`}>
              Skills & Cyber <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4b46a] via-[#f3e098] to-[#c5a059]">Capability Matrix</span>
            </h2>
            <p className={`text-sm sm:text-base ${darkMode ? 'text-neutral-400' : 'text-stone-600'}`}>
              Mastery across offensive penetration testing, SIEM log analysis, cloud security posture management, and security automation.
            </p>
          </div>

          {/* Quick Tool Search Bar */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Filter tools (e.g., Nmap, Splunk, Azure)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-mono border transition-all outline-none ${
                darkMode
                  ? 'bg-[#141414] border-[#2a2318] text-neutral-200 focus:border-[#c5a059] placeholder-neutral-500'
                  : 'bg-white border-stone-200 text-stone-800 focus:border-[#c5a059] placeholder-stone-400'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        {!searchQuery && (
          <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-[#2a2318] pb-4">
            {SKILL_CATEGORIES.map((cat, index) => {
              const isActive = activeTab === index;
              return (
                <button
                  key={cat.title}
                  onClick={() => setActiveTab(index)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold transition-all ${
                    isActive
                      ? darkMode
                        ? 'bg-[#c5a059]/20 text-[#d4b46a] border border-[#c5a059]/40 shadow-sm shadow-black/40'
                        : 'bg-[#c5a059]/15 text-[#8c6b2d] border border-[#c5a059]/30 shadow-sm'
                      : darkMode
                      ? 'bg-[#141414] text-neutral-400 border border-[#2a2318] hover:text-neutral-200 hover:bg-[#1a1a1a]'
                      : 'bg-stone-100 text-stone-600 border border-stone-200 hover:bg-stone-200'
                  }`}
                >
                  {getIcon(cat.iconName)}
                  <span>{cat.title}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-[#c5a059]/30 text-[#f3e098]' : 'bg-[#2a2318] text-neutral-400'}`}>
                    {cat.skills.length}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-5 border transition-all duration-300 space-y-3 ${
                darkMode
                  ? 'bg-[#141414] border-[#2a2318] hover:border-[#c5a059]/40'
                  : 'bg-white border-stone-200 hover:border-[#c5a059]/30 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className={`font-mono font-bold text-sm ${darkMode ? 'text-neutral-100' : 'text-stone-900'}`}>
                    {skill.name}
                  </h4>
                  <span className="text-[11px] font-mono text-[#d4b46a] font-medium">
                    Level: {skill.experience}
                  </span>
                </div>
                <div className="text-right font-mono text-xs font-bold text-[#c5a059]">
                  {skill.level}%
                </div>
              </div>

              {/* Progress Bar */}
              <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? 'bg-[#0a0a0a] border border-[#2a2318]' : 'bg-stone-100'}`}>
                <div
                  className="h-full bg-gradient-to-r from-[#c5a059] via-[#d4b46a] to-[#f3e098] rounded-full transition-all duration-500"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {skill.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      darkMode
                        ? 'bg-[#0a0a0a] text-neutral-300 border-[#2a2318]'
                        : 'bg-stone-100 text-stone-700 border-stone-200'
                    }`}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Key Tools Carousel / Badges */}
        <div className={`mt-12 p-6 rounded-2xl border text-center font-mono text-xs space-y-3 ${
          darkMode ? 'bg-[#141414] border-[#2a2318] text-neutral-300' : 'bg-stone-50 border-stone-200 text-stone-700'
        }`}>
          <div className="text-[#c5a059] font-bold uppercase tracking-wider text-[11px]">
            Primary Security Software & Frameworks Handled:
          </div>
          <div className="flex flex-wrap justify-center items-center gap-2 text-xs">
            {['Nmap', 'Burp Suite Pro', 'Nessus', 'Splunk Enterprise', 'Snort IDS', 'Wireshark', 'BloodHound', 'Mimikatz', 'Microsoft Azure', 'Google Cloud (GCP)', 'Python', 'Linux Kernel'].map((tool, tIdx) => (
              <span
                key={tIdx}
                className={`px-3 py-1 rounded-lg border font-semibold ${
                  darkMode ? 'bg-[#0a0a0a] border-[#c5a059]/30 text-[#d4b46a]' : 'bg-white border-[#c5a059]/30 text-[#8c6b2d]'
                }`}
              >
                ⚡ {tool}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
