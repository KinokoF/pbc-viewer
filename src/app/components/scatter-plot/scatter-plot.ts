import { Component, computed, ElementRef, inject, input, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { fullscreen, windowSize } from '@signality/core';
import { ChartData, ChartOptions } from 'chart.js';
import { formatHex } from 'culori';
import { BaseChartDirective } from 'ng2-charts';
import { LOCALE } from '../../app.config';
import { RichProduct } from '../../models/rich-product';
import { Theme } from '../../services/theme';

@Component({
  imports: [MatButtonModule, MatIconModule, BaseChartDirective],
  selector: 'app-scatter-plot',
  styleUrl: './scatter-plot.scss',
  templateUrl: './scatter-plot.html',
})
export class ScatterPlot {
  readonly products = input.required<RichProduct[]>();
  readonly xAxisKey = input.required<string>();
  readonly xAxisTitle = input.required<string>();
  readonly yAxisKey = input.required<string>();
  readonly yAxisTitle = input.required<string>();

  private readonly theme = inject(Theme);
  private readonly size = windowSize();
  private readonly aspectRatio = computed(() => this.size.width() / this.size.height());
  private readonly container = viewChild.required<ElementRef>('container');

  protected readonly fs = fullscreen({ target: this.container });
  protected readonly data = computed<ChartData<'scatter', RichProduct[]>>(() => ({
    datasets: [
      {
        data: this.products(),
        parsing: { xAxisKey: this.xAxisKey(), yAxisKey: this.yAxisKey() },
        backgroundColor: (ctx) =>
          formatHex({ mode: 'oklch', l: 0.65, c: 0.16, h: ctx.dataIndex * 137.5 }),
      },
    ],
  }));
  protected readonly options = computed<ChartOptions<'scatter'>>(() => ({
    locale: LOCALE,
    aspectRatio: this.aspectRatio(),
    scales: {
      x: {
        beginAtZero: true,
        grace: '10%',
        title: { display: true, text: this.xAxisTitle() },
        grid: { color: this.theme.chartJsColor() },
      },
      y: {
        beginAtZero: true,
        grace: '10%',
        title: { display: true, text: this.yAxisTitle() },
        grid: { color: this.theme.chartJsColor() },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: { label: (t) => [(t.raw as RichProduct).idealoName, t.formattedValue] },
      },
      zoom: {
        pan: {
          enabled: true,
        },
        zoom: {
          wheel: {
            enabled: true,
          },
          pinch: {
            enabled: true,
          },
        },
      },
    },
  }));
}
