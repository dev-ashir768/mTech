// Experience type
export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  technologies: string[];
}

// Education type
export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  year: string;
}

// Project type
export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  technologies: string[];
  image?: string;
  link?: string;
  github?: string;
}

// Skill type
export interface Skill {
  name: string;
  level: number; // 0-100
}

// Skill category
export interface SkillCategory {
  name: string;
  skills: Skill[];
}
