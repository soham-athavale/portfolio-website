import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Experience } from '../../models/experience.model';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { TimelineItemComponent } from '../../shared/components/timeline-item/timeline-item';


@Component({
  selector: 'app-experience',
  imports: [CommonModule, SectionHeaderComponent, TimelineItemComponent],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class ExperienceComponent {

  experiences: Experience[] = [
    {
      id: 1,
      role: 'Software Developer',
      company: 'X Solutions',
      duration: 'Jan 2023 – Present',
      startDate: 'Jan 2023',
      endDate: 'Present',
      points: [
        'Architected and developed scalable Angular applications using standalone components, lazy loading, and modular design patterns, reducing initial load time by 35%.',
        'Designed and integrated RESTful APIs with robust error handling and interceptors, improving system reliability and developer experience across the team.',
        'Led migration of legacy AngularJS modules to modern Angular 17+ with standalone components, cutting technical debt and improving maintainability.',
      ],
      techUsed: ['Angular', 'TypeScript', 'AWS', 'Docker', 'REST APIs', 'CI/CD'],
    },
  ];
}
