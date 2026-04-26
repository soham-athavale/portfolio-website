import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { ButtonComponent } from '../../shared/components/button/button';
import { AnalyticsService } from '../../core/services/analytics';

@Component({
  selector: 'app-resume',
  imports: [CommonModule, SectionHeaderComponent, ButtonComponent],
  templateUrl: './resume.html',
  styleUrl: './resume.css',
})
export class Resume {
  readonly resumeUrl = '/assets/resume/Soham_Resume.pdf';

  highlights: { icon: string; label: string }[] = [
    { icon: '🎓', label: 'B.Tech in Computer Science' },
    { icon: '💼', label: '2+ Years Professional Experience' },
    { icon: '☁️', label: 'AWS Certified Cloud Practitioner' },
    { icon: '🅰️', label: 'Angular Specialist' },
    { icon: '🐳', label: 'Docker & CI/CD Proficient' },
    { icon: '🌍', label: 'Open to Remote Opportunities' },
  ];

  constructor(private analytics: AnalyticsService) {}

  onDownload(): void {
    this.analytics.trackResumeDownload();
  }
}
