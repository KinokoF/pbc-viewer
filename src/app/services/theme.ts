import { computed, DOCUMENT, effect, inject, Service, signal } from '@angular/core';

const THEMES = [
  {
    icon: 'light_mode',
    colorScheme: 'light',
    agThemeMode: 'light',
    chartJsColor: 'rgba(0, 0, 0, 0.1)',
  },
  {
    icon: 'dark_mode',
    colorScheme: 'dark',
    agThemeMode: 'dark-blue',
    chartJsColor: 'rgba(255, 255, 255, 0.1)',
  },
];

const DEFAULT_THEME_INDEX = 1;

@Service()
export class Theme {
  private readonly document = inject(DOCUMENT);

  private readonly index = signal(DEFAULT_THEME_INDEX);
  private readonly theme = computed(() => THEMES[this.index()]);
  private readonly colorScheme = computed(() => this.theme().colorScheme);
  private readonly agThemeMode = computed(() => this.theme().agThemeMode);

  readonly icon = computed(() => this.theme().icon);
  readonly chartJsColor = computed(() => this.theme().chartJsColor);

  constructor() {
    effect(() => {
      this.document.body.style.colorScheme = this.colorScheme();
      this.document.body.setAttribute('data-ag-theme-mode', this.agThemeMode());
    });
  }

  rotate(): void {
    const value = this.index() + 1 < THEMES.length ? this.index() + 1 : 0;

    this.index.set(value);
  }
}
