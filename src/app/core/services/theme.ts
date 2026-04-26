import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private _isDark = new BehaviorSubject<boolean>(true);
  isDark$ = this._isDark.asObservable();

  get isDark(): boolean {
    return this._isDark.getValue();
  }

  initTheme(): void {
    const stored = localStorage.getItem('theme');
    const dark = stored ? stored === 'dark' : true;
    this._isDark.next(dark);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }

  toggleTheme(): void {
    const newVal = !this._isDark.getValue();
    this._isDark.next(newVal);
    const theme = newVal ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }
}