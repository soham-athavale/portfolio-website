export interface Skill {
    id: number;
    name: string;
    icon?: string;
    category: 'frontend' | 'backend' | 'cloud' | 'devops' | 'tools';
    proficiency: number; // 1-100
  }