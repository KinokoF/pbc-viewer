import { httpResource } from '@angular/common/http';
import { Component, effect, input, linkedSignal, viewChild } from '@angular/core';
import { MatError } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FilterCard } from './components/filter-card/filter-card';
import { InfoCard } from './components/info-card/info-card';
import { OpenCard, OpenModel } from './components/open-card/open-card';
import { PlotCard } from './components/plot-card/plot-card';
import { TableCard } from './components/table-card/table-card';
import { PbcFile } from './models/pbc-file';

@Component({
  imports: [
    MatProgressSpinnerModule,
    MatError,
    OpenCard,
    InfoCard,
    FilterCard,
    TableCard,
    PlotCard,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  readonly url = input<string>();

  private readonly form = viewChild.required(OpenCard);
  private readonly request = linkedSignal(() => {
    const url = this.url();

    return url ? { url } : undefined;
  });

  protected readonly resource = httpResource<PbcFile>(() => this.request());
  protected readonly filteredProducts = linkedSignal(() => this.resource.value()!.products);

  constructor() {
    effect(() => {
      if (this.resource.status() === 'resolved') {
        this.form().reset();
      }
    });
  }

  protected load(event: OpenModel): void {
    this.request.set({ url: event.url || URL.createObjectURL(event.file!) });
  }
}
