import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Cloud, Code, ExternalLink, ChevronRight, Terminal, Layers, CheckCircle2, Lock } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

interface ProjectsProps {
  darkMode: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Offensive', 'Defensive', 'Cloud', 'AI & Automation'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#c5a059]/10 border border-[#c5a059]/35 text-[#d4b46a]">
            <Layers className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Hands-on Security Architecture & Labs</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${darkMode ? 'text-neutral-100' : 'text-stone-900'}`}>
            Security Projects & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4b46a] via-[#f3e098] to-[#c5a059]">Case Studies</span>
          </h2>
          <p className={`text-sm sm:text-base ${darkMode ? 'text-neutral-400' : 'text-stone-600'}`}>
            Practical penetration testing labs, Splunk SIEM integration, Active Directory attack paths, and cloud security posture assessments.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                selectedCategory === cat
                  ? darkMode
                    ? 'bg-gradient-to-r from-[#c5a059] to-[#d4b46a] text-black shadow-md shadow-black/50'
                    : 'bg-[#a8843e] text-white shadow-sm'
                  : darkMode
                  ? 'bg-[#141414] text-neutral-400 border border-[#2a2318] hover:text-white'
                  : 'bg-stone-100 text-stone-700 border border-stone-200 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 ${
                darkMode
                  ? 'bg-[#141414] border-[#2a2318] hover:border-[#c5a059]/50 hover:shadow-xl hover:shadow-black/80'
                  : 'bg-white border-stone-200 hover:border-[#c5a059]/40 shadow-sm'
              }`}
            >
              <div>
                {/* Category Badge & Title */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold ${
                    project.category === 'Offensive'
                      ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                      : project.category === 'Defensive'
                      ? 'bg-[#c5a059]/10 text-[#d4b46a] border border-[#c5a059]/30'
                      : project.category === 'Cloud'
                      ? 'bg-[#e5c158]/10 text-[#f3e098] border border-[#e5c158]/30'
                      : 'bg-[#c5a059]/10 text-[#d4b46a] border border-[#c5a059]/30'
                  }`}>
                    {project.category} Security Lab
                  </span>
                  {project.featured && (
                    <span className="text-[10px] font-mono font-semibold text-[#f3e098] bg-[#c5a059]/20 border border-[#c5a059]/40 px-2 py-0.5 rounded">
                      ★ Featured Case
                    </span>
                  )}
                </div>

                <h3 className={`text-xl font-bold font-mono mb-2 ${darkMode ? 'text-neutral-100 group-hover:text-[#d4b46a]' : 'text-stone-900 group-hover:text-[#8c6b2d]'}`}>
                  {project.title}
                </h3>

                <p className={`text-xs leading-relaxed mb-4 ${darkMode ? 'text-neutral-300' : 'text-stone-600'}`}>
                  {project.summary}
                </p>

                {/* Command Snippet Preview */}
                {project.codeSnippetOrCommand && (
                  <div className="mb-4 p-3 rounded-xl bg-[#0a0a0a] border border-[#2a2318] font-mono text-[11px] text-[#d4b46a] overflow-x-auto">
                    <div className="text-[10px] text-neutral-500 mb-1 flex items-center justify-between">
                      <span>Lab Execution Snippet:</span>
                      <Terminal className="w-3 h-3 text-[#c5a059]" />
                    </div>
                    <code>{project.codeSnippetOrCommand.split('\n')[0]}</code>
                  </div>
                )}

                {/* Key Features Bullet List */}
                <div className="space-y-1.5 mb-5">
                  {project.keyFeatures.slice(0, 3).map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059] shrink-0 mt-0.5" />
                      <span className={darkMode ? 'text-neutral-300' : 'text-stone-700'}>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tools Used Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.toolsUsed.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        darkMode ? 'bg-[#0a0a0a] text-neutral-300 border-[#2a2318]' : 'bg-stone-100 text-stone-700 border-stone-200'
                      }`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Deep Dive Button */}
              <button
                onClick={() => setActiveModalProject(project)}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
                  darkMode
                    ? 'bg-[#0a0a0a] hover:bg-[#c5a059]/10 text-[#d4b46a] border border-[#2a2318] hover:border-[#c5a059]/40'
                    : 'bg-stone-50 hover:bg-[#c5a059]/10 text-[#8c6b2d] border border-stone-200'
                }`}
              >
                <span>Read Full Technical Case Study</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Case Study Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className={`w-full max-w-3xl rounded-2xl p-6 sm:p-8 border shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto ${
            darkMode ? 'bg-[#141414] border-[#c5a059]/30 text-neutral-100' : 'bg-white border-stone-200 text-stone-900'
          }`}>
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-[#2a2318]">
              <div>
                <span className="text-xs font-mono font-bold text-[#d4b46a] uppercase tracking-wider">
                  [{activeModalProject.category} Security Lab]
                </span>
                <h3 className="text-2xl font-bold font-mono mt-1">{activeModalProject.title}</h3>
              </div>
              <button
                onClick={() => setActiveModalProject(null)}
                className="p-2 rounded-lg bg-[#2a2318] text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-5 text-xs sm:text-sm leading-relaxed">
              <div>
                <h4 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider mb-1.5">
                  Detailed Lab Overview:
                </h4>
                <p className={`p-4 rounded-xl ${darkMode ? 'bg-[#0a0a0a] border border-[#2a2318] text-neutral-300' : 'bg-stone-50 border border-stone-200 text-stone-700'}`}>
                  {activeModalProject.fullDescription}
                </p>
              </div>

              {activeModalProject.attackVectorOrWorkflow && (
                <div>
                  <h4 className="text-xs font-mono font-bold text-[#e5c158] uppercase tracking-wider mb-1.5">
                    Attack Path / Security Workflow:
                  </h4>
                  <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-[#c5a059]/30 font-mono text-xs text-[#f3e098]">
                    {activeModalProject.attackVectorOrWorkflow}
                  </div>
                </div>
              )}

              {activeModalProject.remediationOrImpact && (
                <div>
                  <h4 className="text-xs font-mono font-bold text-[#d4b46a] uppercase tracking-wider mb-1.5">
                    Remediation & Defense Strategy:
                  </h4>
                  <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-[#c5a059]/30 font-mono text-xs text-[#d4b46a]">
                    {activeModalProject.remediationOrImpact}
                  </div>
                </div>
              )}

              {activeModalProject.codeSnippetOrCommand && (
                <div>
                  <h4 className="text-xs font-mono font-bold text-[#f3e098] uppercase tracking-wider mb-1.5">
                    Sample Command Line Output / Signature:
                  </h4>
                  <pre className="p-4 rounded-xl bg-[#0a0a0a] border border-[#2a2318] font-mono text-xs text-[#d4b46a] overflow-x-auto">
                    <code>{activeModalProject.codeSnippetOrCommand}</code>
                  </pre>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider mb-2">
                  Tools & Technologies Utilized:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.toolsUsed.map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-[#c5a059]/10 text-[#d4b46a] border border-[#c5a059]/30"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end pt-4 border-t border-[#2a2318]">
              <button
                onClick={() => setActiveModalProject(null)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4b46a] text-black font-mono text-xs font-bold hover:brightness-110"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
