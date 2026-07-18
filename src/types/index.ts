export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'Full Stack' | 'Frontend' | 'UI/UX' | 'Packages';
  tags: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  features: string[];
  techStack: string[];
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  percentage: number;
  yearsOfExp: number;
  iconName: string;
  learning?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  techStack: string[];
  type: 'Freelance' | 'Internship' | 'Contribution';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarUrl?: string;
}
