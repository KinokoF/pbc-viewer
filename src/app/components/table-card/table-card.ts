import { Component, computed, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { AgGridAngular } from 'ag-grid-angular';
import {
  AllCommunityModule,
  ColDef,
  ColGroupDef,
  GridOptions,
  ModuleRegistry,
  themeMaterial,
  ValueFormatterFunc,
} from 'ag-grid-community';
import { ObjType } from '../../models/pbc-file';
import { RichProduct } from '../../models/rich-product';

ModuleRegistry.registerModules([AllCommunityModule]);

function getLinkRendererFn(url?: (params: any) => string): (params: any) => string {
  return (params) =>
    `<a href="${url?.(params) ?? params.value}" target="_blank">${params.valueFormatted ?? params.value}</a>`;
}

function getNumberFormatterFn(
  fractionDigits?: number,
): ValueFormatterFunc<RichProduct, number, any> {
  return (params) => params.value?.toFixed(fractionDigits) ?? '';
}

const COMMON_COLUMN_DEFS: (ColDef<RichProduct, any> | ColGroupDef<RichProduct>)[] = [
  {
    headerName: 'Name',
    field: 'idealoName',
    cellRenderer: getLinkRendererFn((params) => params.data.idealoUrl),
  },
  {
    headerName: 'Price',
    field: 'idealoPrice',
    valueFormatter: getNumberFormatterFn(2),
    cellRenderer: getLinkRendererFn((params) => params.data.idealoUrl),
  },
];
const CPU_COLUMN_DEFS: (ColDef<RichProduct, any> | ColGroupDef<RichProduct>)[] = [
  ...COMMON_COLUMN_DEFS,
  { headerName: 'CPU Value', field: 'idealoValue', valueFormatter: getNumberFormatterFn(2) },
  {
    headerName: 'Thread Value',
    field: 'idealoThreadValue',
    valueFormatter: getNumberFormatterFn(2),
  },
  {
    headerName: 'PassMark',
    children: [
      {
        headerName: 'CPU Name',
        field: 'name',
        cellRenderer: getLinkRendererFn(
          (params) => `https://www.cpubenchmark.net/cpu.php?id=${params.data.id}`,
        ),
      },
      { headerName: 'Number of Sockets', field: 'cpuCount' },
      { headerName: 'Cores', field: 'cores' },
      { headerName: 'Logicals', field: 'logicals' },
      { headerName: 'Secondary Cores', field: 'secondaryCores' },
      { headerName: 'Secondary Logicals', field: 'secondaryLogicals' },
      { headerName: 'Price', field: 'price' },
      { headerName: 'CPU Mark', field: 'cpumark' },
      { headerName: 'CPU Value', field: 'value' },
      { headerName: 'Thread Mark', field: 'thread' },
      { headerName: 'Thread Value', field: 'threadValue' },
      { headerName: 'TDP (W)', field: 'tdp' },
      { headerName: 'Power Perf.', field: 'powerPerf' },
      { headerName: 'Test Date', field: 'date' },
      { headerName: 'Socket', field: 'socket' },
      { headerName: 'Category', field: 'cat' },
      { headerName: 'Clock Speed (MHz)', field: 'speed' },
      { headerName: 'Turbo Speed (MHz)', field: 'turbo' },
      { headerName: 'Rank', field: 'rank' },
      { headerName: 'Samples', field: 'samples' },
    ],
  },
];
const GPU_COLUMN_DEFS: (ColDef<RichProduct, any> | ColGroupDef<RichProduct>)[] = [
  ...COMMON_COLUMN_DEFS,
  { headerName: 'Videocard Value', field: 'idealoValue', valueFormatter: getNumberFormatterFn(2) },
  {
    headerName: 'PassMark',
    children: [
      {
        headerName: 'Videocard Name',
        field: 'name',
        cellRenderer: getLinkRendererFn(
          (params) => `https://www.videocardbenchmark.net/gpu.php?id=${params.data.id}`,
        ),
      },
      { headerName: 'Price', field: 'price' },
      { headerName: 'G3D Mark', field: 'g3d' },
      { headerName: 'Videocard Value', field: 'value' },
      { headerName: 'G2D Mark', field: 'g2d' },
      { headerName: 'TDP (W)', field: 'tdp' },
      { headerName: 'Power Perf.', field: 'powerPerf' },
      { headerName: 'VRAM (MB)', field: 'memSize' },
      { headerName: 'Test Date', field: 'date' },
      { headerName: 'Category', field: 'cat' },
      { headerName: 'Bus Interface', field: 'bus' },
      { headerName: 'Core Clock', field: 'coreClk' },
      { headerName: 'Memory Clock', field: 'memClk' },
      { headerName: 'Rank', field: 'rank' },
      { headerName: 'Samples', field: 'samples' },
    ],
  },
];
const DRIVE_COLUMN_DEFS: (ColDef<RichProduct, any> | ColGroupDef<RichProduct>)[] = [
  ...COMMON_COLUMN_DEFS,
  { headerName: 'Drive Value', field: 'idealoValue', valueFormatter: getNumberFormatterFn(2) },
  { headerName: 'Size Value', field: 'idealoSizeValue', valueFormatter: getNumberFormatterFn(2) },
  {
    headerName: 'PassMark',
    children: [
      {
        headerName: 'Drive Name',
        field: 'name',
        cellRenderer: getLinkRendererFn(
          (params) => `https://www.harddrivebenchmark.net/hdd.php?id=${params.data.id}`,
        ),
      },
      { headerName: 'Size', field: 'size' },
      { headerName: 'Disk Mark', field: 'diskmark' },
      { headerName: 'Samples', field: 'samples' },
      { headerName: 'Rank', field: 'rank' },
      { headerName: 'Price', field: 'price' },
      { headerName: 'Drive Value', field: 'value' },
      { headerName: 'Test Date', field: 'date' },
      { headerName: 'Type', field: 'type' },
    ],
  },
];
const DEFAULT_COL_DEF: ColDef<RichProduct> = { filter: true, floatingFilter: true };

function getColumnDefs(type: ObjType): (ColDef<RichProduct, any> | ColGroupDef<RichProduct>)[] {
  switch (type) {
    case 'cpu':
      return CPU_COLUMN_DEFS;
    case 'gpu':
      return GPU_COLUMN_DEFS;
    case 'ssd':
    case 'hdd':
      return DRIVE_COLUMN_DEFS;
  }
}

@Component({
  imports: [MatCardModule, AgGridAngular],
  selector: 'app-table-card',
  styleUrl: './table-card.scss',
  templateUrl: './table-card.html',
})
export class TableCard {
  readonly type = input.required<ObjType>();
  readonly products = input.required<RichProduct[]>();
  readonly filteredProducts = output<RichProduct[]>();

  protected readonly options = computed<GridOptions<RichProduct>>(() => ({
    rowData: this.products(),
    columnDefs: getColumnDefs(this.type()),
    defaultColDef: DEFAULT_COL_DEF,
    autoSizeStrategy: { type: 'fitCellContents' },
    theme: themeMaterial,
    onFilterChanged: (event) => {
      const filtered: RichProduct[] = [];

      event.api.forEachNodeAfterFilter((r) => filtered.push(r.data!));

      this.filteredProducts.emit(filtered);
    },
  }));
}
