import { formatNumber } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { windowSize } from '@signality/core';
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
import { LOCALE } from '../../app.config';
import { ObjType, Region } from '../../models/pbc-file';
import { RichProduct } from '../../models/rich-product';
import { getCurrencySymbol } from '../../utils/utils';

ModuleRegistry.registerModules([AllCommunityModule]);

function getLinkRendererFn(url?: (params: any) => string): (params: any) => string {
  return (params) =>
    `<a href="${url?.(params) ?? params.value}" target="_blank">${params.valueFormatted ?? params.value}</a>`;
}

function getNumberFormatterFn(digitsInfo?: string): ValueFormatterFunc<RichProduct, number, any> {
  return (params) =>
    params.value !== null && params.value !== undefined
      ? formatNumber(params.value, LOCALE, digitsInfo)
      : '';
}

function getPriceFormatterFn(): ValueFormatterFunc<RichProduct, number, any> {
  return getNumberFormatterFn('1.2-2');
}

function getValueFormatterFn(): ValueFormatterFunc<RichProduct, number, any> {
  return getNumberFormatterFn('1.2-2');
}

const DEFAULT_COL_DEF: ColDef<RichProduct> = { filter: true, floatingFilter: true };

function getColumnDefs(
  type: ObjType,
  region: Region,
): (ColDef<RichProduct, any> | ColGroupDef<RichProduct>)[] {
  const COMMON_COLUMN_DEFS: (ColDef<RichProduct, any> | ColGroupDef<RichProduct>)[] = [
    {
      headerName: 'Name',
      field: 'idealoName',
      cellRenderer: getLinkRendererFn((params) => params.data.idealoUrl),
    },
    {
      headerName: `Price (${getCurrencySymbol(region)})`,
      field: 'idealoPrice',
      valueFormatter: getPriceFormatterFn(),
      cellRenderer: getLinkRendererFn((params) => params.data.idealoUrl),
    },
  ];

  switch (type) {
    case 'cpu':
      return [
        ...COMMON_COLUMN_DEFS,
        { headerName: 'CPU Value', field: 'idealoValue', valueFormatter: getValueFormatterFn() },
        {
          headerName: 'Thread Value',
          field: 'idealoThreadValue',
          valueFormatter: getValueFormatterFn(),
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
            { headerName: 'Price ($)', field: 'price' },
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
    case 'gpu':
      return [
        ...COMMON_COLUMN_DEFS,
        {
          headerName: 'Videocard Value',
          field: 'idealoValue',
          valueFormatter: getValueFormatterFn(),
        },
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
            { headerName: 'Price ($)', field: 'price' },
            { headerName: 'G3D Mark', field: 'g3d' },
            { headerName: 'Videocard Value', field: 'value' },
            { headerName: 'G2D Mark', field: 'g2d' },
            { headerName: 'TDP (W)', field: 'tdp' },
            { headerName: 'Power Perf.', field: 'powerPerf' },
            { headerName: 'VRAM (MB)', field: 'memSize' },
            { headerName: 'Test Date', field: 'date' },
            { headerName: 'Category', field: 'cat' },
            { headerName: 'Bus Interface', field: 'bus' },
            { headerName: 'Core Clock (MHz)', field: 'coreClk' },
            { headerName: 'Memory Clock (MHz)', field: 'memClk' },
            { headerName: 'Rank', field: 'rank' },
            { headerName: 'Samples', field: 'samples' },
          ],
        },
      ];
    case 'ssd':
    case 'hdd':
      return [
        ...COMMON_COLUMN_DEFS,
        { headerName: 'Drive Value', field: 'idealoValue', valueFormatter: getValueFormatterFn() },
        {
          headerName: 'Size Value',
          field: 'idealoSizeValue',
          valueFormatter: getValueFormatterFn(),
        },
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
            { headerName: 'Size (GB)', field: 'size' },
            { headerName: 'Disk Mark', field: 'diskmark' },
            { headerName: 'Samples', field: 'samples' },
            { headerName: 'Rank', field: 'rank' },
            { headerName: 'Price ($)', field: 'price' },
            { headerName: 'Drive Value', field: 'value' },
            { headerName: 'Test Date', field: 'date' },
            { headerName: 'Type', field: 'type' },
          ],
        },
      ];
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
  readonly region = input.required<Region>();
  readonly products = input.required<RichProduct[]>();
  readonly filteredProducts = output<RichProduct[]>();

  protected readonly size = windowSize();

  protected readonly options = computed<GridOptions<RichProduct>>(() => ({
    rowData: this.products(),
    columnDefs: getColumnDefs(this.type(), this.region()),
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
