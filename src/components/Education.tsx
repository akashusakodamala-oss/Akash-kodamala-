import React from 'react';
import { GraduationCap, Calendar, MapPin, CheckCircle2, BookOpen, Award } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

interface EducationProps {
  darkMode: boolean;
}

export const Education: React.FC<EducationProps> = ({ darkMode }) => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#c5a059]/10 border border-[#c5a059]/35 text-[#d4b46a]">
            <GraduationCap className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Academic Background</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${darkMode ? 'text-neutral-100' : 'text-stone-900'}`}>
            Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4b46a] via-[#f3e098] to-[#c5a059]">Information Assurance</span>
          </h2>
          <p className={`text-sm sm:text-base ${darkMode ? 'text-neutral-400' : 'text-stone-600'}`}>
            Advanced academic specialization in information systems security paired with rigorous engineering principles.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className={`rounded-2xl p-6 sm:p-8 border transition-all duration-300 relative overflow-hidden ${
                darkMode
                  ? 'bg-[#141414] border-[#2a2318] hover:border-[#c5a059]/40 shadow-xl shadow-black/80'
                  : 'bg-white border-stone-200 shadow-sm hover:border-[#c5a059]/30'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6 pb-6 border-b border-[#2a2318]">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#c5a059]/10 text-[#d4b46a] border border-[#c5a059]/30">
                    <Award className="w-3.5 h-3.5 text-[#e5c158]" />
                    <span>{edu.degree}</span>
                  </div>
                  <h3 className={`text-xl sm:text-2xl font-bold font-mono mt-2 ${darkMode ? 'text-neutral-100' : 'text-stone-900'}`}>
                    {edu.field}
                  </h3>
                  <div className={`text-base font-semibold text-[#d4b46a]`}>
                    {edu.institution}
                  </div>
                </div>

                <div className="space-y-1 text-xs font-mono md:text-right text-neutral-400">
                  <div className="flex items-center md:justify-end gap-1.5 text-neutral-300 font-semibold">
                    <Calendar className="w-4 h-4 text-[#c5a059]" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center md:justify-end gap-1.5 text-neutral-400">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{edu.location}</span>
                  </div>
                  <div className="text-[#d4b46a] font-bold pt-1">
                    ✓ {edu.status}
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider mb-2">
                    Key Academic Highlights:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {edu.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059] shrink-0 mt-0.5" />
                        <span className={darkMode ? 'text-neutral-300' : 'text-stone-700'}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Relevant Coursework */}
                <div>
                  <h4 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#f3e098]" />
                    <span>Core Coursework & Specialized Subjects:</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.relevantCoursework.map((course, cIdx) => (
                      <span
                        key={cIdx}
                        className={`text-[11px] font-mono px-3 py-1 rounded-lg border ${
                          darkMode
                            ? 'bg-[#0a0a0a] text-neutral-300 border-[#2a2318]'
                            : 'bg-stone-100 text-stone-800 border-stone-200'
                        }`}
                      >
                        • {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
