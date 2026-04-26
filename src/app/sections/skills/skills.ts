import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Skill } from '../../models/skill.model';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { SkillBadgeComponent } from '../../shared/components/skill-badge/skill-badge';

interface SkillCategory {
  key: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  imports: [CommonModule, SectionHeaderComponent, SkillBadgeComponent],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {

  categories: SkillCategory[] = [
    { key: 'all',      label: 'All Skills', icon: '⚡' },
    { key: 'frontend', label: 'Frontend',   icon: '🎨' },
    { key: 'backend',  label: 'Backend',    icon: '⚙️' },
    { key: 'cloud',    label: 'Cloud',      icon: '☁️' },
    { key: 'devops',   label: 'DevOps',     icon: '🔧' },
    { key: 'tools',    label: 'Tools',      icon: '🛠️' },
  ];

  activeCategory: string = 'all';

  skills: Skill[] = [
    { id: 1,  name: 'Angular',     icon: '🅰️', category: 'frontend', proficiency: 92 },
    { id: 2,  name: 'TypeScript',  icon: '📘', category: 'frontend', proficiency: 90 },
    { id: 3,  name: 'JavaScript',  icon: '🟨', category: 'frontend', proficiency: 88 },
    { id: 4,  name: 'HTML5',       icon: '🌐', category: 'frontend', proficiency: 95 },
    { id: 5,  name: 'CSS3',        icon: '🎨', category: 'frontend', proficiency: 90 },
    { id: 6,  name: 'REST APIs',   icon: '🔗', category: 'backend',  proficiency: 85 },
    { id: 7,  name: 'AWS',         icon: '☁️', category: 'cloud',    proficiency: 78 },
    { id: 8,  name: 'Docker',      icon: '🐳', category: 'devops',   proficiency: 75 },
    { id: 9,  name: 'CI/CD',       icon: '🔄', category: 'devops',   proficiency: 72 },
    { id: 10, name: 'Git',         icon: '🌿', category: 'tools',    proficiency: 88 },
  ];

  get filteredSkills(): Skill[] {
    if (this.activeCategory === 'all') return this.skills;
    return this.skills.filter(s => s.category === this.activeCategory);
  }

  setCategory(key: string): void {
    this.activeCategory = key;
  }
}
