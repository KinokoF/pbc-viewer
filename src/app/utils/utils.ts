import { Region } from '../models/pbc-file';

const REGION_DATA = {
  de: { locale: 'de-DE', currency: 'EUR' },
  fr: { locale: 'fr-FR', currency: 'EUR' },
  at: { locale: 'de-AT', currency: 'EUR' },
  it: { locale: 'it-IT', currency: 'EUR' },
  es: { locale: 'es-ES', currency: 'EUR' },
  uk: { locale: 'en-GB', currency: 'GBP' },
};

export function getCurrencySymbol(region: Region): string {
  return new Intl.NumberFormat(REGION_DATA[region].locale, {
    style: 'currency',
    currency: REGION_DATA[region].currency,
  })
    .formatToParts(0)
    .find((p) => p.type === 'currency')!.value;
}
