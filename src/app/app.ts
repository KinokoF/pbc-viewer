import { httpResource } from '@angular/common/http';
import { Component, computed, effect, input, linkedSignal, viewChild } from '@angular/core';
import { MatError } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NumberParser } from '@internationalized/number';
import { FilterCard } from './components/filter-card/filter-card';
import { InfoCard } from './components/info-card/info-card';
import { OpenCard, OpenModel } from './components/open-card/open-card';
import { PlotCard } from './components/plot-card/plot-card';
import { TableCard } from './components/table-card/table-card';
import { PbcFile } from './models/pbc-file';
import { RichProduct } from './models/rich-product';

const EN_US_NUMBER_PARSER = new NumberParser('en-US');

const CONVERSION_TO_MB = {
  MB: 1,
  GB: 1_024,
  TB: 1_048_576,
};

function normalizeSize(label: string): number {
  const [num, unit] = label.split(' ');

  return EN_US_NUMBER_PARSER.parse(num) * (CONVERSION_TO_MB as any)[unit];
}

function getRichProducts(pcbFile: PbcFile): RichProduct[] {
  switch (pcbFile.type) {
    case 'cpu':
      return pcbFile.products
        .map((p) => ({
          ...p,
          numCpumark: EN_US_NUMBER_PARSER.parse(p.cpumark),
          numThread: p.thread !== 'NA' ? EN_US_NUMBER_PARSER.parse(p.thread) : null,
          numTdp: p.tdp !== 'NA' ? EN_US_NUMBER_PARSER.parse(p.tdp) : null,
        }))
        .map((p) => ({
          ...p,
          idealoValue: p.numCpumark / p.idealoPrice,
          idealoThreadValue: p.numThread !== null ? p.numThread / p.idealoPrice : null,
        }));
    case 'gpu':
      return pcbFile.products
        .map((p) => ({
          ...p,
          numG3d: EN_US_NUMBER_PARSER.parse(p.g3d),
          numTdp: p.tdp !== 'NA' ? EN_US_NUMBER_PARSER.parse(p.tdp) : null,
        }))
        .map((p) => ({ ...p, idealoValue: p.numG3d / p.idealoPrice }));
    case 'ssd':
    case 'hdd':
      return pcbFile.products
        .map((p) => ({
          ...p,
          numDiskmark: EN_US_NUMBER_PARSER.parse(p.diskmark),
          numSize: normalizeSize(p.size) / 1_024,
        }))
        .map((p) => ({
          ...p,
          idealoValue: p.numDiskmark / p.idealoPrice,
          idealoSizeValue: p.numSize / p.idealoPrice,
        }));
  }
}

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
  protected readonly products = computed(() => getRichProducts(this.resource.value()!));
  protected readonly filteredProducts = linkedSignal(() => this.products());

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
