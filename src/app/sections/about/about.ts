import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { ButtonComponent } from '../../shared/components/button/button';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon';

interface AboutStat {
  value: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-about',
  imports: [CommonModule, SectionHeaderComponent, ButtonComponent, SocialIconComponent],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly githubUrl   = 'https://github.com/soham';
  readonly linkedinUrl = 'https://linkedin.com/in/soham';
  readonly resumeUrl   = '/assets/resume/Soham_Resume.pdf';

  stats: AboutStat[] = [
    { value: '2+',  label: 'Years of Experience', icon: '💼' },
    { value: '10+', label: 'Projects Completed',  icon: '🚀' },
    { value: '5+',  label: 'Certifications',       icon: '🏆' },
    { value: '3+',  label: 'Cloud Platforms',      icon: '☁️' },
  ];

  highlights: string[] = [
    'Angular & TypeScript Expert',
    'AWS Cloud Practitioner',
    'CI/CD & DevOps Practices',
    'REST API Design & Integration',
    'Docker & Containerization',
    'Agile & Scrum Methodologies',
  ];
}
