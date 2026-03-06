
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  category: 'Data Analysis' | 'Web Development';
  link?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
