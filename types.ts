export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  location?: string;
  description: string;
}

export interface InternshipItem {
  role: string;
  company: string;
  duration: string;
  location?: string;
  points: string[];
}

export interface ProjectItem {
  title: string;
  summary: string;
  points: string[];
  status?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface CertificationItem {
  name: string;
  issuer?: string;
}

export interface AchievementItem {
  text: string;
}
