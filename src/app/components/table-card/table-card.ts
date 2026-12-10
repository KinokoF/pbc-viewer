import { formatNumber } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { windowSize } from '@signality/core';
import { AgGridAngular } from 'ag-grid-angular';
import {
  AllCommunityModule,
  CellStyleFunc,
  ColDef,
  ColGroupDef,
  GridOptions,
  ModuleRegistry,
  themeMaterial,
  ValueFormatterFunc,
} from 'ag-grid-community';
import { formatHex, interpolate } from 'culori';
import { LOCALE } from '../../app.config';
import { ObjType, Region } from '../../models/pbc-file';
import { RichProduct } from '../../models/rich-product';
import { getCurrencySymbol } from '../../utils/utils';

ModuleRegistry.registerModules([AllCommunityModule]);

const DEFAULT_COL_DEF: ColDef<RichProduct> = { filter: true, floatingFilter: true };

const redYellowGreen = interpolate(['#f00', '#ff0', '#0f0']);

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

function getArrayFormatterFn(): ValueFormatterFunc<RichProduct, string[], any> {
  return (params) => params.value?.join(', ') ?? '';
}

function getValueCellStyleFn(): CellStyleFunc<RichProduct, number> {
  return (params) => {
    if (params.value) {
      const values = params.api
        .getGridOption('rowData')!
        .map((p: any) => p[params.colDef.field!])
        .filter((v) => v !== null);
      const min = Math.min(...values);
      const max = Math.max(...values);
      const perc = (params.value - min) / (max - min);

      return { backgroundColor: formatHex(redYellowGreen(perc)), color: 'black' };
    }

    return;
  };
}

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
        {
          headerName: 'CPU Value',
          field: 'idealoValue',
          valueFormatter: getValueFormatterFn(),
          cellStyle: getValueCellStyleFn(),
        },
        {
          headerName: 'Thread Value',
          field: 'idealoThreadValue',
          valueFormatter: getValueFormatterFn(),
          cellStyle: getValueCellStyleFn(),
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
            { headerName: 'Price ($)', field: 'price', valueFormatter: getPriceFormatterFn() },
            { headerName: 'CPU Mark', field: 'cpumark', valueFormatter: getNumberFormatterFn() },
            { headerName: 'CPU Value', field: 'value', valueFormatter: getValueFormatterFn() },
            { headerName: 'Thread Mark', field: 'thread', valueFormatter: getNumberFormatterFn() },
            {
              headerName: 'Thread Value',
              field: 'threadValue',
              valueFormatter: getValueFormatterFn(),
            },
            { headerName: 'TDP (W)', field: 'tdp' },
            {
              headerName: 'Power Perf.',
              field: 'powerPerf',
              valueFormatter: getValueFormatterFn(),
              cellStyle: getValueCellStyleFn(),
            },
            { headerName: 'Test Date', field: 'date' },
            { headerName: 'Socket', field: 'socket', valueFormatter: getArrayFormatterFn() },
            { headerName: 'Category', field: 'cat', valueFormatter: getArrayFormatterFn() },
            {
              headerName: 'Clock Speed (MHz)',
              field: 'speed',
              valueFormatter: getNumberFormatterFn(),
            },
            {
              headerName: 'Turbo Speed (MHz)',
              field: 'turbo',
              valueFormatter: getNumberFormatterFn(),
            },
            { headerName: 'Rank', field: 'rank', valueFormatter: getNumberFormatterFn() },
            { headerName: 'Samples', field: 'samples', valueFormatter: getNumberFormatterFn() },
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
          cellStyle: getValueCellStyleFn(),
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
            { headerName: 'Price ($)', field: 'price', valueFormatter: getPriceFormatterFn() },
            { headerName: 'G3D Mark', field: 'g3d', valueFormatter: getNumberFormatterFn() },
            {
              headerName: 'Videocard Value',
              field: 'value',
              valueFormatter: getValueFormatterFn(),
            },
            { headerName: 'G2D Mark', field: 'g2d', valueFormatter: getNumberFormatterFn() },
            { headerName: 'TDP (W)', field: 'tdp' },
            {
              headerName: 'Power Perf.',
              field: 'powerPerf',
              valueFormatter: getValueFormatterFn(),
              cellStyle: getValueCellStyleFn(),
            },
            { headerName: 'VRAM (MB)', field: 'memSize', valueFormatter: getNumberFormatterFn() },
            { headerName: 'Test Date', field: 'date' },
            { headerName: 'Category', field: 'cat', valueFormatter: getArrayFormatterFn() },
            { headerName: 'Bus Interface', field: 'bus' },
            {
              headerName: 'Core Clock (MHz)',
              field: 'coreClk',
              valueFormatter: getNumberFormatterFn(),
            },
            {
              headerName: 'Memory Clock (MHz)',
              field: 'memClk',
              valueFormatter: getNumberFormatterFn(),
            },
            { headerName: 'Rank', field: 'rank', valueFormatter: getNumberFormatterFn() },
            { headerName: 'Samples', field: 'samples', valueFormatter: getNumberFormatterFn() },
          ],
        },
      ];
    case 'ssd':
    case 'hdd':
      return [
        ...COMMON_COLUMN_DEFS,
        {
          headerName: 'Drive Value',
          field: 'idealoValue',
          valueFormatter: getValueFormatterFn(),
          cellStyle: getValueCellStyleFn(),
        },
        {
          headerName: 'Size Value',
          field: 'idealoSizeValue',
          valueFormatter: getValueFormatterFn(),
          cellStyle: getValueCellStyleFn(),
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
            { headerName: 'Size (GB)', field: 'size', valueFormatter: getNumberFormatterFn() },
            { headerName: 'Disk Mark', field: 'diskmark', valueFormatter: getNumberFormatterFn() },
            { headerName: 'Samples', field: 'samples', valueFormatter: getNumberFormatterFn() },
            { headerName: 'Rank', field: 'rank', valueFormatter: getNumberFormatterFn() },
            { headerName: 'Price ($)', field: 'price', valueFormatter: getPriceFormatterFn() },
            { headerName: 'Drive Value', field: 'value', valueFormatter: getValueFormatterFn() },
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
