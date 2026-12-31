import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, Copy, Check, ExternalLink, Shield, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactProps {
  darkMode: boolean;
}

export const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Job Opportunity / Security Consultation',
    message: ''
  });

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#c5a059]/10 border border-[#c5a059]/35 text-[#d4b46a]">
            <Mail className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${darkMode ? 'text-neutral-100' : 'text-stone-900'}`}>
            Get in Touch with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4b46a] via-[#f3e098] to-[#c5a059]">Akash Kodamala</span>
          </h2>
          <p className={`text-sm sm:text-base ${darkMode ? 'text-neutral-400' : 'text-stone-600'}`}>
            Open to full-time Cybersecurity Analyst, SOC Analyst, Security Engineer, and Cloud Security roles across the US (Jersey City, NYC, Hybrid, Remote, or Nationwide Relocation).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`rounded-2xl p-6 sm:p-8 border space-y-6 ${
              darkMode ? 'bg-[#141414] border-[#2a2318] text-neutral-100' : 'bg-white border-stone-200 text-stone-900 shadow-sm'
            }`}>
              <h3 className="text-xl font-bold font-mono border-b border-[#2a2318] pb-4">
                Direct Contact Points
              </h3>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#d4b46a]" />
                </div>
                <div className="flex-1 space-y-1">
                  <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">Email Address</span>
                  <div className="flex items-center justify-between">
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm font-mono font-bold text-[#d4b46a] hover:underline">
                      {PERSONAL_INFO.email}
                    </a>
                    <button
                      onClick={() => copyToClipboard(PERSONAL_INFO.email, 'email')}
                      className="p-1.5 rounded hover:bg-[#2a2318] text-neutral-400 hover:text-white"
                      title="Copy Email"
                    >
                      {copiedField === 'email' ? <Check className="w-4 h-4 text-[#d4b46a]" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#e5c158]/10 border border-[#e5c158]/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#f3e098]" />
                </div>
                <div className="flex-1 space-y-1">
                  <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">Mobile Phone</span>
                  <div className="flex items-center justify-between">
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="text-sm font-mono font-bold text-[#f3e098] hover:underline">
                      {PERSONAL_INFO.phone}
                    </a>
                    <button
                      onClick={() => copyToClipboard(PERSONAL_INFO.phone, 'phone')}
                      className="p-1.5 rounded hover:bg-[#2a2318] text-neutral-400 hover:text-white"
                      title="Copy Phone"
                    >
                      {copiedField === 'phone' ? <Check className="w-4 h-4 text-[#d4b46a]" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center shrink-0">
                  <Linkedin className="w-5 h-5 text-[#d4b46a]" />
                </div>
                <div className="flex-1 space-y-1">
                  <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">LinkedIn Profile</span>
                  <div className="flex items-center justify-between">
                    <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-sm font-mono font-bold text-[#d4b46a] hover:underline flex items-center gap-1">
                      {PERSONAL_INFO.linkedinHandle} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => copyToClipboard(PERSONAL_INFO.linkedin, 'linkedin')}
                      className="p-1.5 rounded hover:bg-[#2a2318] text-neutral-400 hover:text-white"
                      title="Copy LinkedIn URL"
                    >
                      {copiedField === 'linkedin' ? <Check className="w-4 h-4 text-[#d4b46a]" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#e5c158]/10 border border-[#e5c158]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#e5c158]" />
                </div>
                <div className="flex-1 space-y-1">
                  <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">Location & Mobility</span>
                  <p className="text-xs font-mono text-neutral-300">
                    {PERSONAL_INFO.address}
                  </p>
                  <p className="text-[11px] font-mono text-[#d4b46a]">
                    • Jersey City / NYC Metro Area • Open to Nationwide Relocation & Remote
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Message Form Card */}
          <div className="lg:col-span-7">
            <div className={`rounded-2xl p-6 sm:p-8 border ${
              darkMode ? 'bg-[#141414] border-[#2a2318] text-neutral-100' : 'bg-white border-stone-200 text-stone-900 shadow-sm'
            }`}>
              <h3 className="text-xl font-bold font-mono mb-2">
                Send a Message to Akash
              </h3>
              <p className="text-xs text-neutral-400 mb-6 font-mono">
                Interested in hiring Akash or discussing a security project? Leave your message below.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-[#c5a059]/10 border border-[#c5a059]/30 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#c5a059]/20 text-[#d4b46a] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold font-mono text-[#d4b46a]">Message Received!</h4>
                  <p className="text-xs text-neutral-300 font-mono">
                    Thank you for reaching out. Akash will review your note and reply promptly to <strong className="text-white">{formData.email}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', subject: 'Job Opportunity / Security Consultation', message: '' });
                    }}
                    className="px-4 py-2 rounded-xl bg-[#2a2318] text-neutral-200 text-xs font-mono font-bold hover:bg-[#3a3022]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-neutral-400 font-semibold mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Jane Doe (Technical Recruiter)"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none ${
                          darkMode ? 'bg-[#0a0a0a] border-[#2a2318] text-white focus:border-[#c5a059]' : 'bg-stone-50 border-stone-200 text-stone-900 focus:border-[#c5a059]'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-neutral-400 font-semibold mb-1">Your Email</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. recruiter@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none ${
                          darkMode ? 'bg-[#0a0a0a] border-[#2a2318] text-white focus:border-[#c5a059]' : 'bg-stone-50 border-stone-200 text-stone-900 focus:border-[#c5a059]'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-neutral-400 font-semibold mb-1">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border outline-none ${
                        darkMode ? 'bg-[#0a0a0a] border-[#2a2318] text-white focus:border-[#c5a059]' : 'bg-stone-50 border-stone-200 text-stone-900 focus:border-[#c5a059]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 font-semibold mb-1">Message</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Share details about the role, interview invite, or project opportunity..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border outline-none ${
                        darkMode ? 'bg-[#0a0a0a] border-[#2a2318] text-white focus:border-[#c5a059]' : 'bg-stone-50 border-stone-200 text-stone-900 focus:border-[#c5a059]'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4b46a] text-black font-bold hover:brightness-110 flex items-center justify-center gap-2 text-sm shadow-lg shadow-black/50"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Direct Inquiry</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
