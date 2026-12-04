import { Component, computed, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { ObjType, Region } from '../../models/pbc-file';
import { RichProduct } from '../../models/rich-product';
import { getCurrencySymbol } from '../../utils/utils';
import { ScatterPlot } from '../scatter-plot/scatter-plot';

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
