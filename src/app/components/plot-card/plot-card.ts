import { Component, computed, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { ChartData, ChartOptions } from 'chart.js';
import { formatHex } from 'culori';
import { BaseChartDirective } from 'ng2-charts';
import { ObjType, Product, Region } from '../../models/pbc-file';

const REGION_DATA = {
  de: { locale: 'de-DE', currency: 'EUR' },
  fr: { locale: 'fr-FR', currency: 'EUR' },
  at: { locale: 'de-AT', currency: 'EUR' },
  it: { locale: 'it-IT', currency: 'EUR' },
  es: { locale: 'es-ES', currency: 'EUR' },
  uk: { locale: 'en-GB', currency: 'GBP' },
};

const TYPE_TO_X_AXIS = {
  cpu: { key: 'normCpumark', title: 'CPU Mark' },
  gpu: { key: 'normG3d', title: 'G3D Mark' },
  ssd: { key: 'normDiskmark', title: 'Disk Mark' },
  hdd: { key: 'normSize', title: 'Size (GB)' },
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
  imports: [MatCardModule, BaseChartDirective],
  selector: 'app-plot-card',
  styleUrl: './plot-card.scss',
  templateUrl: './plot-card.html',
})
export class PlotCard {
  readonly type = input.required<ObjType>();
  readonly region = input.required<Region>();
  readonly products = input.required<Product[]>();

  protected readonly data = computed<ChartData<'scatter', Product[]>>(() => ({
    datasets: [
      {
        data: this.products(),
        parsing: { xAxisKey: TYPE_TO_X_AXIS[this.type()].key, yAxisKey: 'idealoPrice' },
        backgroundColor: (ctx) =>
          formatHex({ mode: 'oklch', l: 0.65, c: 0.16, h: ctx.dataIndex * 137.5 }),
      },
    ],
  }));
  protected readonly options = computed<ChartOptions<'scatter'>>(() => ({
    scales: {
      x: {
        beginAtZero: true,
        grace: '10%',
        title: { display: true, text: TYPE_TO_X_AXIS[this.type()].title },
      },
      y: {
        beginAtZero: true,
        grace: '10%',
        title: { display: true, text: `Price (${getCurrencySymbol(this.region())})` },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: { label: (t) => [(t.raw as Product).idealoName, t.formattedValue] },
      },
    },
  }));
}
