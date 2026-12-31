import { Certification, SkillCategory, Project, EducationItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Akash Kodamala',
  title: 'Aspiring Cybersecurity Analyst | OSCP, PNPT, CEH Certified',
  shortBio: 'Passionate Cybersecurity Professional with a Master’s degree in Cybersecurity from Saint Peter’s University (May 2025). Certified in OSCP, PNPT, and CEH with hands-on experience in cloud security, penetration testing, threat analysis, incident response, and AI journalism.',
  location: 'Jersey City, New Jersey, United States',
  email: 'akashusakodamala@gmail.com',
  phone: '+1 551-320-0291',
  linkedin: 'https://www.linkedin.com/in/akashkodamala',
  linkedinHandle: 'akashkodamala',
  address: '24 Logan Ave Apt 2, Jersey City, NJ 07306',
  topSkills: ['Generative AI', 'Cybersecurity', 'Ethical Hacking', 'Penetration Testing', 'Cloud Security (Azure & GCP)'],
  openToRoles: ['Cybersecurity Analyst', 'Information Security Engineer', 'Penetration Tester / SOC Analyst', 'Cloud Security Specialist'],
  bioParagraphs: [
    "I’m a passionate Cybersecurity Professional with a Master’s degree in Cybersecurity from Saint Peter’s University, USA (May 2025). I specialize in building secure, resilient systems and helping organizations protect their infrastructure from evolving cyber threats.",
    "My hands-on experience spans across penetration testing, threat analysis, and incident response, where I’ve worked extensively with tools like Nmap, Burp Suite, Nessus, Splunk, and Snort. Along the way, I’ve earned globally recognized certifications such as OSCP, PNPT, and CEH, strengthening my expertise in offensive and defensive security techniques.",
    "With a background in software engineering and cloud technologies (Microsoft Azure & Google Cloud), I bring a unique perspective that blends security, practicality, and innovation. I thrive on solving real-world challenges, automating processes, and continuously learning emerging technologies in cybersecurity.",
    "Beyond the technical world, I enjoy reading, gaming, and exploring new tech trends that shape the digital future. As an AI journalist and cybersecurity enthusiast, I'm passionate about sharing knowledge and contributing to a safer cyber ecosystem."
  ]
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'oscp',
    name: 'Offensive Security Certified Professional',
    acronym: 'OSCP',
    issuer: 'Offensive Security (OffSec)',
    date: 'Earned',
    status: 'Earned',
    badgeColor: 'from-amber-500 to-red-600',
    description: 'Gold-standard certification validating rigorous hands-on penetration testing expertise, custom exploit modification, web application attacks, Active Directory exploitation, and professional report writing under strict time constraints.',
    skillsVerified: [
      'Active Directory Exploitation',
      'Buffer Overflow & Exploit Modification',
      'Privilege Escalation (Linux & Windows)',
      'Port Scanning & Enumerations (Nmap)',
      'Tunneling & Pivoting',
      'Penetration Testing Report Writing'
    ],
    credentialDetails: 'OffSec Certified - Verified Offensive Security Professional'
  },
  {
    id: 'pnpt',
    name: 'Practical Network Penetration Tester',
    acronym: 'PNPT',
    issuer: 'TCM Security',
    date: 'Earned',
    status: 'Earned',
    badgeColor: 'from-emerald-500 to-teal-600',
    description: 'Practical, real-world network penetration testing certification covering OSINT gathering, external/internal network security assessments, Active Directory compromise, privilege escalation, and live debriefing.',
    skillsVerified: [
      'Open Source Intelligence (OSINT)',
      'External & Internal Pentesting',
      'Active Directory Attacks (Kerberoasting, LLMNR Poisoning)',
      'Domain Dominance & Persistence',
      'Exec-Level Security Debriefing'
    ],
    credentialDetails: 'TCM Security Verified Practical Network Pentester'
  },
  {
    id: 'ceh',
    name: 'Certified Ethical Hacker',
    acronym: 'CEH',
    issuer: 'EC-Council',
    date: 'Earned',
    status: 'Earned',
    badgeColor: 'from-cyan-500 to-blue-600',
    description: 'Comprehensive mastery of ethical hacking methodologies, footprinting and reconnaissance, network scanning, system hacking, web application vulnerabilities, cryptography, and cloud security fundamentals.',
    skillsVerified: [
      'Ethical Hacking Methodologies',
      'Vulnerability Scanning (Nessus)',
      'Web Application Security (OWASP Top 10)',
      'Sniffing & Social Engineering',
      'Cloud & IoT Security Basics'
    ],
    credentialDetails: 'EC-Council Certified Ethical Hacker'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Offensive Security & Pentesting',
    iconName: 'ShieldAlert',
    skills: [
      { name: 'Nmap & Network Enumeration', level: 95, experience: 'Advanced', tags: ['Recon', 'Port Scanning', 'NSE Scripts'] },
      { name: 'Burp Suite Pro / Web Security', level: 92, experience: 'Advanced', tags: ['OWASP Top 10', 'API Testing', 'Intercept'] },
      { name: 'Active Directory Attacks', level: 90, experience: 'Advanced', tags: ['Kerberoasting', 'BloodHound', 'Mimikatz'] },
      { name: 'Nessus Vulnerability Assessment', level: 88, experience: 'Proficient', tags: ['Vulnerability Scan', 'Compliance', 'Patch Audit'] },
      { name: 'Metasploit & Exploit Frameworks', level: 85, experience: 'Proficient', tags: ['Payloads', 'Post-Exploitation', 'Shells'] }
    ]
  },
  {
    title: 'Defensive Security & Incident Response',
    iconName: 'ShieldCheck',
    skills: [
      { name: 'Splunk SIEM & Log Analysis', level: 90, experience: 'Advanced', tags: ['SPL Queries', 'Dashboards', 'Threat Hunting'] },
      { name: 'Snort / Suricata IDS/IPS', level: 86, experience: 'Proficient', tags: ['Rule Writing', 'Traffic Inspection', 'Alerting'] },
      { name: 'Incident Response & Threat Analysis', level: 88, experience: 'Proficient', tags: ['Root Cause', 'IOC Identification', 'Triage'] },
      { name: 'Wireshark & Packet Analysis', level: 92, experience: 'Advanced', tags: ['PCAP Analysis', 'Protocol Analysis', 'TCP/IP'] }
    ]
  },
  {
    title: 'Cloud Security & Infrastructure',
    iconName: 'Cloud',
    skills: [
      { name: 'Microsoft Azure Security', level: 85, experience: 'Proficient', tags: ['Microsoft Defender', 'IAM', 'NSGs', 'Key Vault'] },
      { name: 'Google Cloud Platform (GCP)', level: 82, experience: 'Proficient', tags: ['GCP IAM', 'VPC Firewall', 'Cloud Armor'] },
      { name: 'Linux / Windows Hardening', level: 90, experience: 'Advanced', tags: ['GPO', 'SSH Security', 'Kernel Hardening'] },
      { name: 'Docker & Container Security', level: 80, experience: 'Competent', tags: ['Image Audit', 'Least Privilege', 'Isolation'] }
    ]
  },
  {
    title: 'Programming, AI & Automation',
    iconName: 'Code',
    skills: [
      { name: 'Generative AI & LLM Security', level: 92, experience: 'Advanced', tags: ['Prompt Injection Audit', 'AI Security', 'GenAI'] },
      { name: 'Python Scripting for Security', level: 88, experience: 'Proficient', tags: ['Automation', 'Socket Prog', 'Requests', 'Parsers'] },
      { name: 'Bash & PowerShell Automation', level: 85, experience: 'Proficient', tags: ['CLI Scripts', 'Log Parsing', 'SysAdmin'] },
      { name: 'AI Journalism & Tech Analysis', level: 90, experience: 'Expert', tags: ['Tech Insights', 'AI Ethics', 'Threat Trends'] }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'ad-pentest-lab',
    title: 'Enterprise Active Directory Pentest & Domain Escalation Lab',
    category: 'Offensive',
    summary: 'Designed and executed a multi-vector penetration test against an enterprise Active Directory domain environment, achieving Domain Admin privileges through Kerberoasting and delegation attacks.',
    fullDescription: 'Constructed an enterprise-simulated Active Directory laboratory with Windows Server domain controllers, certificate services, and workstation endpoints. Executed stealthy reconnaissance using BloodHound and Responder, captured initial foothold through AS-REP Roasting, and performed internal lateral movement using pass-the-hash and Kerberoasting to obtain full domain dominance.',
    keyFeatures: [
      'Enumerated domain trust relationships, user rights, and SPNs with BloodHound & PowerView',
      'Exploited unconstrained delegation and Kerberoastable service accounts',
      'Extracted offline NTLM hashes and cracked them using Hashcat with custom rule dictionaries',
      'Documented remediation playbook including tier-based AD architecture and gMSA enforcement'
    ],
    attackVectorOrWorkflow: 'Reconnaissance -> AS-REP / Kerberoast -> Password Cracking -> Lateral Movement via WinRM -> Unconstrained Delegation Exploitation -> Domain Admin Access.',
    remediationOrImpact: 'Implemented Kerberos AES256 encryption, elevated SPN password complexity to 32+ characters, deployed Service Principal Name auditing, and enforced Least Privilege Tiered Admin Access Model.',
    toolsUsed: ['BloodHound', 'Mimikatz', 'Impacket', 'Hashcat', 'PowerView', 'Responder', 'Rubeus'],
    featured: true,
    codeSnippetOrCommand: 'GetUserSPNs.py -request -dc-ip 10.0.0.5 domain.local/user -outputfile hashes.txt\nhashcat -m 13100 hashes.txt /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/d3ad0ne.rule'
  },
  {
    id: 'splunk-snort-siem',
    title: 'Automated Threat Detection & SIEM Monitoring Dashboard',
    category: 'Defensive',
    summary: 'Deployed Snort IDS alongside Splunk Enterprise to capture live network anomalous traffic, correlate security event logs, and trigger real-time incident notifications.',
    fullDescription: 'Engineered an integrated SOC laboratory simulating malicious network activity including SQL injection attacks, SYN floods, and brute force login attempts. Configured Snort custom detection rules and forwarded unified syslog streams to Splunk Enterprise. Developed custom SPL queries and dynamic dashboards for quick triage and alert severity scoring.',
    keyFeatures: [
      'Created custom Snort detection signatures for HTTP parameter tampered payloads',
      'Configured Splunk Universal Forwarder to parse Linux auth logs and Web server access logs',
      'Built automated alerts sending instant incident webhooks when brute-force thresholds are exceeded',
      'Correlated firewall drops with web application firewall (WAF) rule violations'
    ],
    attackVectorOrWorkflow: 'Traffic Monitoring -> Snort Packet Inspection -> Syslog Stream -> Splunk SPL Indexing -> Real-time Security Alerting & SOC Triage.',
    remediationOrImpact: 'Reduced threat detection dwell time from hours to under 30 seconds with 98.5% detection accuracy for common OWASP Top 10 web vectors.',
    toolsUsed: ['Splunk Enterprise', 'Snort IDS', 'Wireshark', 'Python', 'Syslog-ng', 'Linux'],
    featured: true,
    codeSnippetOrCommand: 'alert tcp $EXTERNAL_NET any -> $HTTP_SERVERS 80 (msg:"POSSIBLE SQL INJECTION ATTEMPT"; content:"UNION"; nocase; content:"SELECT"; nocase; sid:1000001; rev:1;)'
  },
  {
    id: 'cloud-security-azure-gcp',
    title: 'Multi-Cloud Infrastructure Security Audit & CIS Hardening',
    category: 'Cloud',
    summary: 'Performed comprehensive cloud security posture management (CSPM) and IAM privilege audits across Microsoft Azure and Google Cloud Platform environments.',
    fullDescription: 'Evaluated cloud resource configurations against CIS (Center for Internet Security) benchmarks for Microsoft Azure and GCP. Audited IAM role assignments, storage bucket public exposure, Network Security Group (NSG) ingress rules, and secrets key management practices to secure cloud workloads.',
    keyFeatures: [
      'Audited Azure Active Directory (Microsoft Entra ID) Conditional Access Policies and MFA enforcement',
      'Identified and remediated overly permissive GCP IAM bindings and public Cloud Storage buckets',
      'Automated cloud resource compliance scanning using custom Python scripts and CLI tooling',
      'Configured Azure Sentinel log workspace integration for cloud threat intelligence'
    ],
    attackVectorOrWorkflow: 'Resource Discovery -> Policy Compliance Audit -> Privilege Escalation Path Check -> Automated Remediation Scripting -> Log Hardening.',
    remediationOrImpact: 'Eliminated 100% of open public storage buckets and enforced Principle of Least Privilege (PoLP) across 45+ service principal accounts.',
    toolsUsed: ['Microsoft Azure', 'Google Cloud Platform (GCP)', 'Prowler', 'Azure Defender', 'Python', 'Terraform'],
    featured: true,
    codeSnippetOrCommand: 'az role assignment list --all --output json | jq \'.[] | select(.roleDefinitionName=="Owner")\''
  },
  {
    id: 'ai-vulnerability-analyzer',
    title: 'GenAI Security Assessment & Prompt Injection Guardrail',
    category: 'AI & Automation',
    summary: 'Built an automated Python tool evaluating LLM prompt injection vulnerabilities and auditing AI model input/output guardrails in modern web applications.',
    fullDescription: 'Leveraged generative AI and cybersecurity principles to build a vulnerability analyzer targeting LLM-integrated applications. Tested system prompt overrides, indirect prompt injections through external data sources, and data leakage vectors to help developers secure GenAI applications.',
    keyFeatures: [
      'Simulated direct and indirect prompt injection attacks against LLM API endpoints',
      'Generated automated Markdown security assessment reports with risk severity matrix',
      'Implemented input sanitation wrappers and output filtering guardrails for AI tools',
      'Featured as part of AI Journalism research on emerging AI security attack surfaces'
    ],
    attackVectorOrWorkflow: 'System Prompt Extraction -> Indirect Data Poisoning -> Jailbreak Vector Execution -> Output Filtering Evaluation -> Remediation Guidance.',
    remediationOrImpact: 'Provided developer remediation framework preventing 95%+ of standard jailbreak attempts and securing context injection vectors.',
    toolsUsed: ['Generative AI', 'Python', 'Burp Suite', 'OWASP Top 10 for LLM', 'API Security'],
    featured: true,
    codeSnippetOrCommand: 'python3 ai_security_audit.py --target https://api.internal-app.local --test-suite prompt_injection_v2'
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'masters',
    degree: 'Master of Science (MS)',
    field: 'Computer and Information Systems Security / Information Assurance',
    institution: 'Saint Peter\'s University',
    location: 'Jersey City, New Jersey, USA',
    period: 'August 2023 - May 2025',
    status: 'Graduated / Completed (May 2025)',
    highlights: [
      'Specialized in Information Assurance, Network Security, and Cyber Defense.',
      'Hands-on research in Penetration Testing, Cloud Security Architecture, and Incident Response.',
      'Earned OSCP, PNPT, and CEH certifications alongside degree coursework.',
      'Led student technical workshops on Ethical Hacking and Splunk Log Monitoring.'
    ],
    relevantCoursework: [
      'Cybersecurity & Information Assurance',
      'Penetration Testing & Ethical Hacking',
      'Cloud Infrastructure & Virtualization Security',
      'Network Security & Threat Vulnerability Assessment',
      'Incident Response & Digital Forensics',
      'Software Security & Operating System Hardening'
    ]
  },
  {
    id: 'bachelors',
    degree: 'Bachelor of Engineering (BE)',
    field: 'Electrical and Electronics Engineering',
    institution: 'KKR&KSR Institute of Technology & Sciences (CC-JR)',
    location: 'Vinjanampadu Village, India',
    period: 'June 2018 - April 2022',
    status: 'Completed',
    highlights: [
      'Strong foundational training in engineering logic, signal analysis, systems design, and computing.',
      'Developed strong algorithmic problem-solving skills and hardware/software communication principles.',
      'Active participant in technical symposiums and computing clubs.'
    ],
    relevantCoursework: [
      'Computer Systems Architecture',
      'Signals & Systems Analysis',
      'Microprocessors & Embedded Systems',
      'Control Systems Engineering',
      'Programming Fundamentals & Data Structures'
    ]
  }
];

export const TERMINAL_PRESETS = [
  { label: 'System Overview', command: 'whoami' },
  { label: 'View Certifications', command: 'certifications' },
  { label: 'List Top Skills', command: 'skills' },
  { label: 'Run Nmap Audit', command: 'nmap scan' },
  { label: 'Splunk Query', command: 'splunk query' },
  { label: 'Education Info', command: 'education' },
  { label: 'View Projects', command: 'projects' },
  { label: 'Contact Info', command: 'contact' },
  { label: 'AI Security Insight', command: 'ai-analysis' }
];
