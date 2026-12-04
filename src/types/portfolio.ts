import type { IconType } from 'react-icons';

export type ProjectCategory = 'Full Stack' | 'Next.js / React' | 'Backend & AI';

export interface Project {
  title: string;
  category: ProjectCategory;
  desc: string;
  tags: string[];
  img?: string;
  link: string | null;
  github: string | null;
  serverGithub?: string;
}

export type SkillCategory =
  | 'Programming Languages'
  | 'Frontend'
  | 'Backend'
  | 'Database & Caching'
  | 'DevOps & Cloud'
  | 'Testing & API Tools'
  | 'Auth & Security'
  | 'Other Essential Tools';

export type SkillFilterCategory = 'All Technologies' | SkillCategory;

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: IconType;
  color: string;
}

export interface ExperienceAccent {
  topLine: string;
  orb: string;
  iconBox: string;
  pill: string;
  dot: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  period: string;
  icon: string;
  accent: ExperienceAccent;
  summary: string;
  bullets: string[];
  highlights: string[];
  certificate: string | null;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface StoredContactMessage extends ContactPayload {
  id: string;
  createdAt: string;
  ip: string;
  emailed: boolean;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string[]>;
}
