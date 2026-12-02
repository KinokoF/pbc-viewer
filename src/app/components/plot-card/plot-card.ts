import { Component, computed, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { ObjType, Region } from '../../models/pbc-file';
import { RichProduct } from '../../models/rich-product';
import { ScatterPlot } from '../scatter-plot/scatter-plot';

const REGION_DATA = {
  de: { locale: 'de-DE', currency: 'EUR' },
  fr: { locale: 'fr-FR', currency: 'EUR' },
  at: { locale: 'de-AT', currency: 'EUR' },
  it: { locale: 'it-IT', currency: 'EUR' },
  es: { locale: 'es-ES', currency: 'EUR' },
  uk: { locale: 'en-GB', currency: 'GBP' },
};

function getCurrencySymbol(region: Region): string {
  return new Intl.NumberFormat(REGION_DATA[region].locale, {
    style: 'currency',
    currency: REGION_DATA[region].currency,
  })
    .formatToParts(0)
    .find((p) => p.type === 'currency')!.value;
}

@Component({
  imports: [MatCardModule, MatTabsModule, ScatterPlot],
  selector: 'app-plot-card',
  styleUrl: './plot-card.scss',
  templateUrl: './plot-card.html',
})
export class PlotCard {
  readonly type = input.required<ObjType>();
  readonly region = input.required<Region>();
  readonly products = input.required<RichProduct[]>();

  protected readonly priceLabel = computed(() => `Price (${getCurrencySymbol(this.region())})`);
}
