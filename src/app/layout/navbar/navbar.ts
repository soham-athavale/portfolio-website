import {
  Component, OnInit, OnDestroy, HostListener, Inject, PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';
import { ScrollService } from '../../core/services/scroll';
import { AnalyticsService } from '../../core/services/analytics';
import { ButtonComponent } from '../../shared/components/button/button';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon';

interface NavLink {
  label: string;
  sectionId: string;
}

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, ButtonComponent, SocialIconComponent],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent implements OnInit, OnDestroy {

  navLinks: NavLink[] = [
    { label: 'Home',           sectionId: 'home'           },
    { label: 'About',          sectionId: 'about'          },
    { label: 'Skills',         sectionId: 'skills'         },
    { label: 'Projects',       sectionId: 'projects'       },
    { label: 'Experience',     sectionId: 'experience'     },
    { label: 'Certifications', sectionId: 'certifications' },
    { label: 'Contact',        sectionId: 'contact'        },
  ];

  activeSection: string = 'home';
  isScrolled:    boolean = false;
  isVisible:     boolean = false;
  isMobileOpen:  boolean = false;
  lastScrollY:   number  = 0;

  readonly githubUrl   = 'https://github.com/soham';
  readonly linkedinUrl = 'https://linkedin.com/in/soham';
  readonly resumeUrl   = '/assets/resume/Soham_Resume.pdf';

  private subs = new Subscription();
  private isBrowser: boolean;

  constructor(
    private scrollService: ScrollService,
    private analytics: AnalyticsService,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    this.subs.add(
      this.scrollService.activeSectionChange.subscribe(section => {
        this.activeSection = section;
      })
    );
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!this.isBrowser) return;
    const currentY = window.scrollY;

    this.isScrolled = currentY > 50;

    // Show on scroll up, hide on scroll down
    if (currentY < this.lastScrollY || currentY < 80) {
      this.isVisible = true;
    } else {
      this.isVisible = false;
      this.isMobileOpen = false;
    }

    this.lastScrollY = currentY;
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    if (!this.isBrowser) return;
    // Show navbar when mouse is within top 80px (desktop only)
    if (e.clientY <= 80) {
      this.isVisible = true;
    }
  }

  navigateTo(sectionId: string): void {
    this.scrollService.scrollTo(sectionId);
    this.isMobileOpen = false;
  }

  toggleMobileMenu(): void {
    this.isMobileOpen = !this.isMobileOpen;
  }

  closeMobileMenu(): void {
    this.isMobileOpen = false;
  }

  onResumeClick(): void {
    this.analytics.trackResumeDownload();
  }

  onSocialClick(platform: string): void {
    this.analytics.trackSocialClick(platform);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
