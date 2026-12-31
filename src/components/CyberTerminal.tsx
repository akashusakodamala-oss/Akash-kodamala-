import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Play, RotateCcw, Copy, Check, Lock, Shield, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, CERTIFICATIONS, SKILL_CATEGORIES, PROJECTS, EDUCATION, TERMINAL_PRESETS } from '../data/portfolioData';
import { TerminalLog } from '../types';

interface CyberTerminalProps {
  darkMode: boolean;
}

export const CyberTerminal: React.FC<CyberTerminalProps> = ({ darkMode }) => {
  const [inputVal, setInputVal] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [logs, setLogs] = useState<TerminalLog[]>([
    {
      id: 'init-1',
      command: 'system-init --mode=interactive',
      output: (
        <div className="space-y-1.5">
          <div className="text-emerald-400 font-bold">
            [+] AKASH KODAMALA CYBERSECURITY LAB TERMINAL v3.2
          </div>
          <div className="text-slate-400">
            Type <span className="text-amber-400 font-bold">help</span> or click preset buttons below to run security tools & inspect portfolio data.
          </div>
        </div>
      ),
      timestamp: '00:00:01',
      type: 'info'
    }
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleCommand = (cmdStr: string) => {
    const rawCmd = cmdStr.trim().toLowerCase();
    if (!rawCmd) return;

    if (rawCmd === 'clear') {
      setLogs([]);
      setInputVal('');
      return;
    }

    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    let outputContent: React.ReactNode = '';

    switch (rawCmd) {
      case 'help':
        outputContent = (
          <div className="space-y-1 text-neutral-300">
            <div className="text-[#e5c158] font-bold">AVAILABLE COMMANDS:</div>
            <div>• <span className="text-[#c5a059] font-bold">whoami</span> - Display profile & career overview</div>
            <div>• <span className="text-[#c5a059] font-bold">certifications</span> - View OSCP, PNPT, CEH details</div>
            <div>• <span className="text-[#c5a059] font-bold">skills</span> - List tools, SIEM & pentest capabilities</div>
            <div>• <span className="text-[#c5a059] font-bold">nmap scan</span> - Simulate network security port enumeration</div>
            <div>• <span className="text-[#c5a059] font-bold">splunk query</span> - Execute SPL security event analysis</div>
            <div>• <span className="text-[#c5a059] font-bold">education</span> - Display MS degree & academic record</div>
            <div>• <span className="text-[#c5a059] font-bold">projects</span> - View Active Directory & Cloud pentest labs</div>
            <div>• <span className="text-[#c5a059] font-bold">contact</span> - Show email, phone & LinkedIn handle</div>
            <div>• <span className="text-[#c5a059] font-bold">ai-analysis</span> - Show AI cybersecurity summary</div>
            <div>• <span className="text-[#c5a059] font-bold">clear</span> - Clear output screen</div>
          </div>
        );
        break;

      case 'whoami':
        outputContent = (
          <div className="space-y-2 text-neutral-300">
            <div className="text-[#d4b46a] font-bold">USER_IDENTITY: {PERSONAL_INFO.name}</div>
            <div className="text-[#f3e098]">{PERSONAL_INFO.title}</div>
            <div className="text-neutral-400">{PERSONAL_INFO.location}</div>
            <div className="text-neutral-300">{PERSONAL_INFO.shortBio}</div>
          </div>
        );
        break;

      case 'certifications':
      case 'certs':
        outputContent = (
          <div className="space-y-3">
            <div className="text-[#e5c158] font-bold">GLOBAL CERTIFICATIONS EARNED:</div>
            {CERTIFICATIONS.map(c => (
              <div key={c.id} className="p-2.5 rounded bg-[#0a0a0a] border border-[#2a2318] space-y-1">
                <div className="text-[#d4b46a] font-bold">[{c.acronym}] {c.name}</div>
                <div className="text-xs text-neutral-400">Issuer: {c.issuer} | Status: {c.status}</div>
                <div className="text-xs text-neutral-300">{c.description}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'skills':
        outputContent = (
          <div className="space-y-2 text-neutral-300">
            <div className="text-[#d4b46a] font-bold">PRIMARY TECHNICAL TOOLSET:</div>
            {SKILL_CATEGORIES.map(cat => (
              <div key={cat.title}>
                <div className="text-[#f3e098] font-semibold">{cat.title}:</div>
                <div className="text-neutral-300 pl-3">
                  {cat.skills.map(s => `${s.name} (${s.experience})`).join(' • ')}
                </div>
              </div>
            ))}
          </div>
        );
        break;

      case 'nmap scan':
      case 'nmap':
        outputContent = (
          <div className="space-y-1 font-mono text-[#d4b46a] text-xs">
            <div className="text-neutral-400">Starting Nmap 7.94 ( https://nmap.org ) at {new Date().toISOString()}</div>
            <div>Nmap scan report for target.internal-network.local (10.0.4.15)</div>
            <div>Host is up (0.00042s latency).</div>
            <div className="pt-1 text-[#e5c158] font-bold">PORT     STATE SERVICE       VERSION</div>
            <div>22/tcp   open  ssh           OpenSSH 8.9p1 Ubuntu 3ubuntu0.1</div>
            <div>80/tcp   open  http          Apache httpd 2.4.52</div>
            <div>88/tcp   open  kerberos-sec  Heimdal Kerberos</div>
            <div>389/tcp  open  ldap          Active Directory LDAP</div>
            <div>445/tcp  open  microsoft-ds  Windows Server 2022 SMB</div>
            <div>3389/tcp open  ms-wbt-server Microsoft Terminal Services</div>
            <div className="pt-2 text-neutral-400">[+] Nmap done: 1 IP address (1 host up) scanned in 1.48 seconds. All services enumerated.</div>
          </div>
        );
        break;

      case 'splunk query':
      case 'splunk':
        outputContent = (
          <div className="space-y-1.5 font-mono text-xs">
            <div className="text-[#e5c158]">SPL RUN: <span className="text-white">index=security_logs sourcetype=linux_secure "FAILED password" | stats count by src_ip, user | sort -count</span></div>
            <div className="p-2.5 rounded bg-[#0a0a0a] border border-[#2a2318] text-neutral-300 space-y-1">
              <div className="text-[#d4b46a] font-bold">RESULTS RETURNED (TOP SUSPICIOUS IPs):</div>
              <div>1. 192.168.1.104 | User: root | Attempts: 452 | Action: Blocked by Snort Rule #10004</div>
              <div>2. 10.0.0.88     | User: admin| Attempts: 128 | Action: Alert Triggered to Webhook</div>
            </div>
          </div>
        );
        break;

      case 'education':
        outputContent = (
          <div className="space-y-2 text-neutral-300">
            <div className="text-[#e5c158] font-bold">ACADEMIC RECORD:</div>
            {EDUCATION.map(e => (
              <div key={e.id} className="p-2 rounded bg-[#0a0a0a] border border-[#2a2318]">
                <div className="text-[#d4b46a] font-bold">{e.degree} in {e.field}</div>
                <div className="text-[#f3e098]">{e.institution} ({e.period})</div>
                <div className="text-neutral-400 text-xs">{e.status} • {e.location}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        outputContent = (
          <div className="space-y-2 text-neutral-300">
            <div className="text-[#e5c158] font-bold">SECURITY CASE STUDIES & LABS:</div>
            {PROJECTS.map(p => (
              <div key={p.id} className="p-2 rounded bg-[#0a0a0a] border border-[#2a2318]">
                <div className="text-[#d4b46a] font-bold">[{p.category}] {p.title}</div>
                <div className="text-neutral-300">{p.summary}</div>
                <div className="text-xs text-neutral-400">Tools: {p.toolsUsed.join(', ')}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        outputContent = (
          <div className="space-y-1.5 text-neutral-300">
            <div className="text-[#d4b46a] font-bold">CONTACT AKASH KODAMALA:</div>
            <div>• Email: <span className="text-[#f3e098]">{PERSONAL_INFO.email}</span></div>
            <div>• Phone: <span className="text-[#f3e098]">{PERSONAL_INFO.phone}</span></div>
            <div>• LinkedIn: <span className="text-[#f3e098]">{PERSONAL_INFO.linkedin}</span></div>
            <div>• Location: <span className="text-neutral-400">{PERSONAL_INFO.location}</span></div>
          </div>
        );
        break;

      case 'ai-analysis':
        outputContent = (
          <div className="space-y-1.5 text-slate-300">
            <div className="text-purple-400 font-bold">AI CANDIDATE ASSESSMENT SCORE: 98/100</div>
            <div className="p-2.5 rounded bg-slate-950 border border-purple-500/30 text-xs leading-relaxed space-y-1">
              <div><strong className="text-emerald-400">Strength 1:</strong> Rare combination of OSCP, PNPT, and CEH credentials demonstrating both offensive depth and structured methodology.</div>
              <div><strong className="text-emerald-400">Strength 2:</strong> Master of Science in Cybersecurity from Saint Peter's University (2025) backed by software engineering & cloud security knowledge.</div>
              <div><strong className="text-emerald-400">Strength 3:</strong> Dual experience in Azure & GCP cloud security along with Splunk SIEM and Snort IDS defensive monitoring.</div>
            </div>
          </div>
        );
        break;

      default:
        outputContent = (
          <div className="text-red-400 font-mono">
            zsh: command not found: {cmdStr}. Type <span className="text-amber-400 underline">help</span> to view available terminal commands.
          </div>
        );
        break;
    }

    setLogs(prev => [
      ...prev,
      {
        id: `cmd-${Date.now()}`,
        command: cmdStr,
        output: outputContent,
        timestamp: time
      }
    ]);
    setInputVal('');
  };

  const copyTerminalOutput = () => {
    const textOutput = logs
      ? logs.map(l => `$ ${l.command}\n${typeof l.output === 'string' ? l.output : '[Output rendered]'}`).join('\n\n')
      : '';
    navigator.clipboard.writeText(textOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="terminal" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#c5a059]/10 border border-[#c5a059]/35 text-[#d4b46a]">
            <Terminal className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Interactive Cyber Sandbox</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${darkMode ? 'text-neutral-100' : 'text-stone-900'}`}>
            Security Analyst <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4b46a] via-[#f3e098] to-[#c5a059]">CLI Simulator</span>
          </h2>
          <p className={`text-sm sm:text-base ${darkMode ? 'text-neutral-400' : 'text-stone-600'}`}>
            Run live security commands or click preset options below to interactively explore Akash's credentials, penetration test audits, and Splunk queries.
          </p>
        </div>

        {/* Terminal Container */}
        <div className={`rounded-2xl border shadow-2xl overflow-hidden transition-all ${
          darkMode
            ? 'bg-[#141414] border-[#2a2318] shadow-black/80 text-neutral-100'
            : 'bg-neutral-950 border-stone-800 text-neutral-100'
        }`}>
          
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0a0a0a] border-b border-[#2a2318] font-mono text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-[#c5a059]/80" />
              <span className="ml-2 text-neutral-400 hidden sm:inline">akash@cybersecurity-analyst-lab:~</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={copyTerminalOutput}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#1a1a1a] hover:bg-[#2a2318] text-neutral-300 text-[11px]"
                title="Copy output"
              >
                {copied ? <Check className="w-3 h-3 text-[#d4b46a]" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Output'}</span>
              </button>

              <button
                onClick={() => setLogs([])}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#1a1a1a] hover:bg-[#2a2318] text-neutral-300 text-[11px]"
                title="Clear screen"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {/* Quick Command Preset Buttons Bar */}
          <div className="p-3 bg-[#0a0a0a]/80 border-b border-[#2a2318] flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-neutral-400 text-[11px] font-semibold mr-1">Quick Run:</span>
            {TERMINAL_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => handleCommand(preset.command)}
                className="px-2.5 py-1 rounded bg-[#1a1a1a] hover:bg-[#c5a059]/20 text-[#d4b46a] border border-[#2a2318] hover:border-[#c5a059]/40 text-[11px] transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Terminal Output Area */}
          <div className="p-5 font-mono text-xs space-y-4 min-h-[320px] max-h-[460px] overflow-y-auto leading-relaxed">
            {logs.map((log) => (
              <div key={log.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-neutral-400">
                  <span className="text-[#c5a059] font-bold">akash@sec-lab:~$</span>
                  <span className="text-white font-bold">{log.command}</span>
                  <span className="text-[10px] text-neutral-500 ml-auto">{log.timestamp}</span>
                </div>
                <div className="pl-4 text-neutral-300">
                  {log.output}
                </div>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Interactive Command Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommand(inputVal);
            }}
            className="flex items-center gap-2 p-3 bg-[#0a0a0a] border-t border-[#2a2318] font-mono text-xs"
          >
            <span className="text-[#c5a059] font-bold pl-2">akash@sec-lab:~$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type command (e.g. whoami, nmap scan, splunk query, certifications)..."
              className="flex-1 bg-transparent border-none outline-none text-[#d4b46a] placeholder-neutral-500 text-xs font-mono"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded bg-gradient-to-r from-[#c5a059] to-[#d4b46a] hover:brightness-110 text-black font-bold flex items-center gap-1"
            >
              <Play className="w-3 h-3 fill-black" />
              <span>Run</span>
            </button>
          </form>

        </div>

      </div>
    </section>
  );
};
