export interface ProfileData {
  name: string;
  fullName: string;
  title: string;
  secondaryTitle: string;
  bio: string;
  about: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  architecture: string;
  features: string[];
  category: string;
  featured: boolean;
  githubUrl?: string;
  demoUrl?: string;
  challenges?: string[];
  results?: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  sources?: string[];
  isError?: boolean;
}
