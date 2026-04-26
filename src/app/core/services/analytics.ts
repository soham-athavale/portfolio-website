import { Injectable, NgZone } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {

  constructor(private ngZone: NgZone) {}

  trackEvent(category: string, action: string, label?: string): void {
    this.ngZone.runOutsideAngular(() => {
      console.log(`[Analytics] ${category} | ${action} | ${label ?? ''}`);
      // Plug in Google Analytics / PostHog here when ready
    });
  }

  trackPageView(page: string): void {
    this.ngZone.runOutsideAngular(() => {
      console.log(`[Analytics] PageView: ${page}`);
    });
  }

  trackResumeDownload(): void {
    this.trackEvent('Resume', 'Download', 'Soham_Resume');
  }

  trackContactSubmit(): void {
    this.trackEvent('Contact', 'FormSubmit', 'ContactForm');
  }

  trackSocialClick(platform: string): void {
    this.trackEvent('Social', 'Click', platform);
  }
}