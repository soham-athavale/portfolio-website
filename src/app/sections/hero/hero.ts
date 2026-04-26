import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollService } from '../../core/services/scroll';
import { AnalyticsService } from '../../core/services/analytics';
import { ButtonComponent } from '../../shared/components/button/button';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon';
@Component({
  selector: 'app-hero',
  imports: [CommonModule, ButtonComponent, SocialIconComponent],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnInit, OnDestroy {

  readonly githubUrl   = 'https://github.com/soham';
  readonly linkedinUrl = 'https://linkedin.com/in/soham';
  readonly resumeUrl   = '/assets/resume/Soham_Resume.pdf';

  roles: string[] = [
    'Software Engineer',
    'Angular Specialist',
    'Cloud Enthusiast',
    'Full Stack Developer',
  ];

  currentRoleIndex = 0;
  displayedText    = '';
  isDeleting       = false;
  typingSpeed      = 50;

  private typingTimer: any;

  constructor(
    private scrollService: ScrollService,
    private analytics: AnalyticsService
  ) {}

  ngOnInit(): void {
    this.startTyping();
  }

  private startTyping(): void {
    const currentRole = this.roles[this.currentRoleIndex];

    if (this.isDeleting) {
      this.displayedText = currentRole.substring(0, this.displayedText.length - 1);
    } else {
      this.displayedText = currentRole.substring(0, this.displayedText.length + 1);
    }

    let speed = this.isDeleting ? 60 : this.typingSpeed;

    if (!this.isDeleting && this.displayedText === currentRole) {
      speed = 1800;
      this.isDeleting = true;
    } else if (this.isDeleting && this.displayedText === '') {
      this.isDeleting = false;
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
      speed = 400;
    }

    this.typingTimer = setTimeout(() => this.startTyping(), speed);
  }

  scrollToContact(): void {
    this.scrollService.scrollTo('contact');
    this.analytics.trackEvent('Hero', 'CTA', 'Contact');
  }

  scrollToProjects(): void {
    this.scrollService.scrollTo('projects');
    this.analytics.trackEvent('Hero', 'CTA', 'Projects');
  }

  onResumeClick(): void {
    this.analytics.trackResumeDownload();
  }

  ngOnDestroy(): void {
    clearTimeout(this.typingTimer);
  }
}
