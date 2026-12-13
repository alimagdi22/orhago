import { Injectable, afterNextRender, signal } from '@angular/core';

const THEME_KEY = 'orhas-theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  readonly isDark = signal(false);

  constructor() {
    afterNextRender(() => {
      // a saved choice from the toggle wins; otherwise follow the visitor's system theme
      const saved = this.readSaved();
      const media = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null;
      this.apply(saved ? saved === 'dark' : !!media?.matches, false);

      media?.addEventListener?.('change', (event) => {
        if (!this.readSaved()) {
          this.apply(event.matches, false);
        }
      });
    });
  }

  toggle(): void {
    this.apply(!this.isDark());
  }

  private readSaved(): 'dark' | 'light' | null {
    try {
      const value = localStorage.getItem(THEME_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch {
      return null;
    }
  }

  private apply(dark: boolean, persist = true): void {
    this.isDark.set(dark);
    document.documentElement.classList.toggle('dark', dark);

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
      } catch {}
    }
  }
}
