import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollService } from '../../core/services/scroll';
import { AnalyticsService } from '../../core/services/analytics';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon';
import { ButtonComponent } from '../../shared/components/button/button';

interface FooterLink {
  label: string;
  sectionId: string;
}

@Component({
  selector: 'app-footer',
  imports: [CommonModule, SocialIconComponent, ButtonComponent],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {

  readonly githubUrl   = 'https://github.com/soham';
  readonly linkedinUrl = 'https://linkedin.com/in/soham';
  readonly resumeUrl   = '/assets/resume/Soham_Resume.pdf';
  readonly currentYear = new Date().getFullYear();

  footerLinks: FooterLink[] = [
    { label: 'Home',           sectionId: 'home'           },
    { label: 'About',          sectionId: 'about'          },
    { label: 'Skills',         sectionId: 'skills'         },
    { label: 'Projects',       sectionId: 'projects'       },
    { label: 'Experience',     sectionId: 'experience'     },
    { label: 'Certifications', sectionId: 'certifications' },
    { label: 'Contact',        sectionId: 'contact'        },
  ];

  constructor(
    private scrollService: ScrollService,
    private analytics: AnalyticsService
  ) {}

  navigateTo(sectionId: string): void {
    this.scrollService.scrollTo(sectionId);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onSocialClick(platform: string): void {
    this.analytics.trackSocialClick(platform);
  }

  onResumeClick(): void {
    this.analytics.trackResumeDownload();
  }
}
