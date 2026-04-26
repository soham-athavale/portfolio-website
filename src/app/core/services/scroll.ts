import { Injectable, NgZone } from '@angular/core';
import { fromEvent, Subject } from 'rxjs';
import { throttleTime, map, distinctUntilChanged } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private activeSection$ = new Subject<string>();
  activeSectionChange = this.activeSection$.asObservable();

  private sections: string[] = [
    'home', 'about', 'skills', 'projects',
    'experience', 'certifications', 'contact'
  ];

  constructor(private ngZone: NgZone) {
    this.initSectionObserver();
  }

  scrollTo(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  getScrollY(): number {
    return window.scrollY;
  }

  private initSectionObserver(): void {
    this.ngZone.runOutsideAngular(() => {
      fromEvent(window, 'scroll')
        .pipe(
          throttleTime(100),
          map(() => this.getActiveSection()),
          distinctUntilChanged()
        )
        .subscribe(section => {
          this.ngZone.run(() => {
            if (section) this.activeSection$.next(section);
          });
        });
    });
  }

  private getActiveSection(): string {
    let current = '';
    for (const id of this.sections) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 100) current = id;
      }
    }
    return current;
  }
}