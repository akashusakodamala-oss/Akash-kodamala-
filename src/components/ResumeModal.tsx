import React, { useState } from 'react';
import { X, Printer, Download, Copy, Check, Mail, Phone, MapPin, Linkedin, Award, Shield, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO, CERTIFICATIONS, SKILL_CATEGORIES, EDUCATION, PROJECTS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, darkMode }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const resumeText = `
${PERSONAL_INFO.name}
${PERSONAL_INFO.title}
Location: ${PERSONAL_INFO.location}
Contact: ${PERSONAL_INFO.address} | Phone: ${PERSONAL_INFO.phone} | Email: ${PERSONAL_INFO.email}
LinkedIn: ${PERSONAL_INFO.linkedin}

SUMMARY:
${PERSONAL_INFO.bioParagraphs.join('\n\n')}

CERTIFICATIONS:
${CERTIFICATIONS.map(c => `- ${c.acronym} (${c.name}): Issued by ${c.issuer}`).join('\n')}

EDUCATION:
${EDUCATION.map(e => `- ${e.degree} in ${e.field}, ${e.institution} (${e.period}) - ${e.status}`).join('\n')}

KEY SKILLS:
${SKILL_CATEGORIES.map(cat => `${cat.title}: ${cat.skills.map(s => s.name).join(', ')}`).join('\n')}

FEATURED PROJECTS:
${PROJECTS.map(p => `- ${p.title} (${p.category}): ${p.summary}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className={`w-full max-w-4xl h-[90vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 ${
        darkMode ? 'bg-[#141414] border-[#c5a059]/30 text-neutral-100' : 'bg-white border-stone-200 text-stone-900'
      }`}>
        
        {/* Modal Top Control Bar */}
        <div className="flex items-center justify-between p-4 bg-[#0a0a0a] border-b border-[#2a2318] font-mono text-xs text-neutral-200">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#c5a059]" />
            <span className="font-bold text-sm">Akash_Kodamala_Resume.pdf</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#2a2318] text-neutral-200 border border-[#2a2318] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#d4b46a]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Resume' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#c5a059] to-[#d4b46a] hover:brightness-110 text-black font-bold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[#2a2318] text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Container */}
        <div className="flex-1 p-6 sm:p-10 overflow-y-auto space-y-8 print:p-0 print:overflow-visible text-sm font-sans">
          
          {/* Header */}
          <div className="border-b pb-6 border-[#2a2318]">
            <h1 className="text-3xl font-black font-mono tracking-tight text-[#d4b46a]">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-mono font-bold text-neutral-300 mt-1">
              {PERSONAL_INFO.title}
            </p>
            <p className="text-xs text-neutral-400 mt-1">
              {PERSONAL_INFO.location}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-300 mt-3 pt-3 border-t border-[#2a2318]">
              <div className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <div className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>{PERSONAL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5 text-[#c5a059]" />
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="underline hover:text-[#d4b46a]">
                  {PERSONAL_INFO.linkedinHandle}
                </a>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-sm font-mono font-bold uppercase text-[#d4b46a] tracking-wider border-b border-[#2a2318] pb-1">
              Professional Summary
            </h2>
            <div className="text-xs leading-relaxed space-y-2 text-neutral-300">
              {PERSONAL_INFO.bioParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="text-sm font-mono font-bold uppercase text-[#d4b46a] tracking-wider border-b border-[#2a2318] pb-1">
              Professional Certifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              {CERTIFICATIONS.map(c => (
                <div key={c.id} className="p-3 rounded-lg bg-[#0a0a0a] border border-[#2a2318] text-xs font-mono space-y-1">
                  <div className="text-[#e5c158] font-bold">{c.acronym}</div>
                  <div className="text-neutral-200 font-semibold">{c.name}</div>
                  <div className="text-[11px] text-neutral-400">{c.issuer}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-sm font-mono font-bold uppercase text-[#d4b46a] tracking-wider border-b border-[#2a2318] pb-1">
              Education
            </h2>
            {EDUCATION.map(e => (
              <div key={e.id} className="space-y-1 text-xs">
                <div className="flex justify-between font-mono font-bold text-neutral-100">
                  <span>{e.institution}</span>
                  <span className="text-[#d4b46a]">{e.period}</span>
                </div>
                <div className="text-[#f3e098] font-semibold">{e.degree} in {e.field}</div>
                <div className="text-neutral-400 text-[11px]">{e.status} • {e.location}</div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <h2 className="text-sm font-mono font-bold uppercase text-[#d4b46a] tracking-wider border-b border-[#2a2318] pb-1">
              Technical Tooling & Capabilities
            </h2>
            <div className="space-y-2 text-xs font-mono">
              {SKILL_CATEGORIES.map(cat => (
                <div key={cat.title}>
                  <strong className="text-neutral-200">{cat.title}: </strong>
                  <span className="text-neutral-400">
                    {cat.skills.map(s => s.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Security Projects */}
          <div className="space-y-3">
            <h2 className="text-sm font-mono font-bold uppercase text-[#d4b46a] tracking-wider border-b border-[#2a2318] pb-1">
              Featured Security Case Studies
            </h2>
            {PROJECTS.map(p => (
              <div key={p.id} className="space-y-1 text-xs">
                <div className="font-mono font-bold text-neutral-100">
                  [{p.category}] {p.title}
                </div>
                <p className="text-neutral-300 leading-relaxed">{p.summary}</p>
                <div className="text-[11px] font-mono text-neutral-400">
                  Tools: {p.toolsUsed.join(', ')}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
