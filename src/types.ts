import type { ReactNode } from 'react';

export interface Certification {
  id: string;
  name: string;
  acronym: string;
  issuer: string;
  date: string;
  status: 'Active' | 'Earned';
  badgeColor: string;
  description: string;
  skillsVerified: string[];
  credentialDetails: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 1-100
    experience: string;
    tags: string[];
  }[];
}

export interface Project {
  id: string;
  title: string;
  category: 'Offensive' | 'Defensive' | 'Cloud' | 'AI & Automation';
  summary: string;
  fullDescription: string;
  keyFeatures: string[];
  attackVectorOrWorkflow?: string;
  remediationOrImpact?: string;
  toolsUsed: string[];
  featured: boolean;
  codeSnippetOrCommand?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
  relevantCoursework: string[];
}

export interface TerminalLog {
  id: string;
  command: string;
  output: string | ReactNode;
  timestamp: string;
  type?: 'standard' | 'success' | 'error' | 'warning' | 'info';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
