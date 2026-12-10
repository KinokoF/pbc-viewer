import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import localeEn from '@angular/common/locales/en';
import localeEs from '@angular/common/locales/es';
import localeFr from '@angular/common/locales/fr';
import localeIt from '@angular/common/locales/it';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import zoomPlugin from 'chartjs-plugin-zoom';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';

registerLocaleData(localeDe);
registerLocaleData(localeFr);
registerLocaleData(localeIt);
registerLocaleData(localeEs);
registerLocaleData(localeEn);

const SUPPORTED_LOCALES = ['de', 'fr', 'it', 'es', 'en'];

export const LOCALE = SUPPORTED_LOCALES.some((l) => navigator.language.startsWith(l))
  ? navigator.language
  : 'en-US';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter([], withComponentInputBinding()),
    provideCharts(withDefaultRegisterables(zoomPlugin)),
    { provide: LOCALE_ID, useValue: LOCALE },
  ],
};
