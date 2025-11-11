export interface PersonalInfo {
  name: string;
  title: string;
  description: string;
  email: string;
  phone: string;
  location: string;
  avatar: string;
  social: {
    github: string;
    linkedin: string;
    twitter: string;
    dribbble: string;
  };
}

export interface Skill {
  name: string;
  level: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  link: string;
  featured: boolean;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  skills: Skill[];
  projects: Project[];
  services: Service[];
  experiences: Experience[];
}
