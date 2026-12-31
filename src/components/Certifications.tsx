import React, { useState } from 'react';
import { Award, CheckCircle2, Shield, ExternalLink, ChevronRight, Lock, KeyRound } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Certification } from '../types';

interface CertificationsProps {
  darkMode: boolean;
}

export const Certifications: React.FC<CertificationsProps> = ({ darkMode }) => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#c5a059]/10 border border-[#c5a059]/35 text-[#d4b46a]">
            <Award className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Industry Gold Standard Certifications</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${darkMode ? 'text-neutral-100' : 'text-stone-900'}`}>
            Globally Recognized <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4b46a] via-[#f3e098] to-[#c5a059]">Certifications</span>
          </h2>
          <p className={`text-sm sm:text-base ${darkMode ? 'text-neutral-400' : 'text-stone-600'}`}>
            Proven, hands-on offensive & defensive security credentials validating real-world penetration testing, Active Directory exploitation, and ethical hacking.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className={`rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 ${
                darkMode
                  ? 'bg-[#141414] border-[#2a2318] hover:border-[#c5a059]/50 hover:shadow-xl hover:shadow-black/80'
                  : 'bg-white border-stone-200 hover:border-[#c5a059]/40 hover:shadow-lg'
              }`}
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-[#c5a059] to-[#a8843e] flex items-center justify-center text-black shadow-md font-mono font-black text-lg`}>
                    <Shield className="w-6 h-6 text-black" />
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold ${
                    darkMode ? 'bg-[#c5a059]/10 text-[#d4b46a] border border-[#c5a059]/30' : 'bg-[#c5a059]/15 text-[#8c6b2d] border border-[#c5a059]/30'
                  }`}>
                    {cert.status}
                  </span>
                </div>

                {/* Title & Acronym */}
                <div className="space-y-1 mb-3">
                  <div className="text-xs font-mono font-semibold text-[#c5a059] uppercase tracking-wider">
                    {cert.issuer}
                  </div>
                  <h3 className={`text-xl font-bold font-mono ${darkMode ? 'text-neutral-100 group-hover:text-[#d4b46a]' : 'text-stone-900 group-hover:text-[#8c6b2d]'}`}>
                    {cert.acronym}
                  </h3>
                  <div className={`text-xs font-medium ${darkMode ? 'text-neutral-300' : 'text-stone-700'}`}>
                    {cert.name}
                  </div>
                </div>

                {/* Summary */}
                <p className={`text-xs leading-relaxed mb-4 ${darkMode ? 'text-neutral-400' : 'text-stone-600'}`}>
                  {cert.description}
                </p>

                {/* Key Skills Verified Chips */}
                <div className="space-y-2 mb-6">
                  <div className={`text-[11px] font-mono font-semibold uppercase ${darkMode ? 'text-neutral-400' : 'text-stone-500'}`}>
                    Verified Capabilities:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skillsVerified.map((skill, idx) => (
                      <span
                        key={idx}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          darkMode ? 'bg-[#0a0a0a] text-neutral-300 border border-[#2a2318]' : 'bg-stone-100 text-stone-700 border border-stone-200'
                        }`}
                      >
                        • {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inspect Details Button */}
              <button
                onClick={() => setSelectedCert(cert)}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
                  darkMode
                    ? 'bg-[#0a0a0a] hover:bg-[#c5a059]/10 text-[#d4b46a] border border-[#2a2318] hover:border-[#c5a059]/40'
                    : 'bg-stone-50 hover:bg-[#c5a059]/10 text-[#8c6b2d] border border-stone-200'
                }`}
              >
                <span>View Full Scope</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Certification Inspect Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className={`w-full max-w-2xl rounded-2xl p-6 border shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200 ${
            darkMode ? 'bg-[#141414] border-[#c5a059]/30 text-neutral-100' : 'bg-white border-stone-200 text-stone-900'
          }`}>
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-[#2a2318]">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-[#c5a059] to-[#a8843e] flex items-center justify-center text-black font-black text-lg shadow-md`}>
                  <Shield className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-mono">{selectedCert.acronym} - {selectedCert.name}</h3>
                  <p className="text-xs font-mono text-[#d4b46a]">Issued by {selectedCert.issuer}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-1.5 rounded-lg bg-[#2a2318] text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-4 text-xs font-mono">
              <div>
                <span className="text-neutral-400 block mb-1 font-semibold uppercase text-[10px]">Certification Overview:</span>
                <p className={`p-3 rounded-xl ${darkMode ? 'bg-[#0a0a0a] border border-[#2a2318] text-neutral-300' : 'bg-stone-50 border border-stone-200 text-stone-700'}`}>
                  {selectedCert.description}
                </p>
              </div>

              <div>
                <span className="text-neutral-400 block mb-2 font-semibold uppercase text-[10px]">Technical Skills Verified in Exam:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCert.skillsVerified.map((skill, idx) => (
                    <div key={idx} className={`flex items-center gap-2 p-2 rounded-lg border ${darkMode ? 'bg-[#0a0a0a] border-[#c5a059]/20 text-[#d4b46a]' : 'bg-[#c5a059]/10 border-[#c5a059]/30 text-[#8c6b2d]'}`}>
                      <CheckCircle2 className="w-4 h-4 text-[#c5a059] shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-3 rounded-xl flex items-center justify-between border ${darkMode ? 'bg-[#0a0a0a] border border-[#2a2318] text-neutral-300' : 'bg-stone-100 border-stone-200 text-stone-800'}`}>
                <div className="flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#e5c158]" />
                  <span>Credential Status: <strong className="text-[#d4b46a]">{selectedCert.status}</strong></span>
                </div>
                <span className="text-[10px] text-neutral-400">{selectedCert.credentialDetails}</span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4b46a] text-black font-mono text-xs font-bold hover:brightness-110"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
