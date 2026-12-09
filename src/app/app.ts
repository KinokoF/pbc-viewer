import { httpResource } from '@angular/common/http';
import { Component, computed, effect, input, linkedSignal, viewChild } from '@angular/core';
import { MatError } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NumberParser } from '@internationalized/number';
import { FilterCard } from './components/filter-card/filter-card';
import { Header } from './components/header/header';
import { InfoCard } from './components/info-card/info-card';
import { OpenCard, OpenModel } from './components/open-card/open-card';
import { PlotCard } from './components/plot-card/plot-card';
import { TableCard } from './components/table-card/table-card';
import { BaseProduct, CpuProduct, DriveProduct, GpuProduct, PbcFile } from './models/pbc-file';
import {
  RichBaseProduct,
  RichCpuProduct,
  RichDriveProduct,
  RichGpuProduct,
  RichProduct,
} from './models/rich-product';

const EN_US_NUMBER_PARSER = new NumberParser('en-US');
const USD_CURRENCY_PARSER = new NumberParser('en-US', { style: 'currency', currency: 'USD' });

const NA = 'NA';

const CONVERSION_TO_MB = {
  MB: 1,
  GB: 1_024,
  TB: 1_048_576,
};

const CONVERSION_TO_MHZ = {
  MHz: 1,
  GHz: 1_000,
};

function normalizeSize(label: string): number {
  const [num, unit] = label.split(' ');

  return +num * (CONVERSION_TO_MB as any)[unit];
}

function normalizeClock(label: string): number {
  const [num, unit] = label.split(' ');

  return +num * (CONVERSION_TO_MHZ as any)[unit];
}

function enrichBaseProduct(from: BaseProduct): RichBaseProduct {
  return {
    objType: from.objType,
    idealoName: from.idealoName,
    idealoUrl: from.idealoUrl,
    idealoPrice: from.idealoPrice,
    id: +from.id,
    name: from.name,
    samples: +from.samples,
    rank: from.rank,
    price: from.price !== NA ? USD_CURRENCY_PARSER.parse(from.price.replace(/\*$/, '')) : null,
    value: from.value !== NA ? +from.value : null,
    date: from.date,
    href: from.href,
    output: from.output,
  };
}

function enrichCpuProduct(from: CpuProduct): RichCpuProduct {
  const cpumark = EN_US_NUMBER_PARSER.parse(from.cpumark);
  const thread = from.thread !== NA ? EN_US_NUMBER_PARSER.parse(from.thread) : null;

  return {
    ...enrichBaseProduct(from),
    cpumark,
    thread,
    threadValue: from.threadValue !== NA ? +from.threadValue : null,
    tdp: from.tdp !== NA ? +from.tdp : null,
    powerPerf: from.powerPerf !== NA ? EN_US_NUMBER_PARSER.parse(from.powerPerf) : null,
    socket: from.socket.split(/,\s*/),
    cat: from.cat.split(/,\s*/),
    speed: +from.speed,
    turbo: from.turbo !== NA ? +from.turbo : null,
    cpuCount: from.cpuCount,
    cores: +from.cores,
    logicals: +from.logicals,
    secondaryCores: +from.secondaryCores,
    secondaryLogicals: +from.secondaryLogicals,
    family: from.family !== undefined ? +from.family : undefined,
    idealoValue: cpumark / from.idealoPrice,
    idealoThreadValue: thread !== null ? thread / from.idealoPrice : null,
  };
}

function enrichGpuProduct(from: GpuProduct): RichGpuProduct {
  const g3d = EN_US_NUMBER_PARSER.parse(from.g3d);

  return {
    ...enrichBaseProduct(from),
    g3d,
    g2d: EN_US_NUMBER_PARSER.parse(from.g2d),
    tdp: from.tdp !== NA ? +from.tdp : null,
    powerPerf: from.powerPerf !== NA ? EN_US_NUMBER_PARSER.parse(from.powerPerf) : null,
    cat: from.cat.split(/,\s*/),
    bus: from.bus !== NA ? from.bus : null,
    memSize: from.memSize !== NA ? normalizeSize(from.memSize) : null,
    coreClk: from.coreClk !== NA ? normalizeClock(from.coreClk) : null,
    memClk: from.memClk !== NA ? normalizeClock(from.memClk) : null,
    idealoValue: g3d / from.idealoPrice,
  };
}

function enrichDriveProduct(from: DriveProduct): RichDriveProduct {
  const size = normalizeSize(from.size) / 1024;
  const diskmark = EN_US_NUMBER_PARSER.parse(from.diskmark);

  return {
    ...enrichBaseProduct(from),
    size,
    diskmark,
    type: from.type,
    idealoValue: diskmark / from.idealoPrice,
    idealoSizeValue: size / from.idealoPrice,
  };
}

function enrichProducts(pcbFile: PbcFile): RichProduct[] {
  switch (pcbFile.type) {
    case 'cpu':
      return pcbFile.products.map((p) => enrichCpuProduct(p));
    case 'gpu':
      return pcbFile.products.map((p) => enrichGpuProduct(p));
    case 'ssd':
    case 'hdd':
      return pcbFile.products.map((p) => enrichDriveProduct(p));
  }
}

@Component({
  imports: [
    MatProgressSpinnerModule,
    MatError,
    Header,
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
  protected readonly products = computed(() => enrichProducts(this.resource.value()!));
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
