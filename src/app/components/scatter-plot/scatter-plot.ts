import { Component, computed, input } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { formatHex } from 'culori';
import { BaseChartDirective } from 'ng2-charts';
import { LOCALE } from '../../app.config';
import { RichProduct } from '../../models/rich-product';

@Component({
  imports: [BaseChartDirective],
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
    scales: {
      x: {
        beginAtZero: true,
        grace: '10%',
        title: { display: true, text: this.xAxisTitle() },
      },
      y: {
        beginAtZero: true,
        grace: '10%',
        title: { display: true, text: this.yAxisTitle() },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: { label: (t) => [(t.raw as RichProduct).idealoName, t.formattedValue] },
      },
    },
  }));
}
