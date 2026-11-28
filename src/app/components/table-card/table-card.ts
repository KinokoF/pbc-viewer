import { Component, computed, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { AgGridAngular } from 'ag-grid-angular';
import {
  AllCommunityModule,
  ColDef,
  ColTypeDefs,
  GridOptions,
  ModuleRegistry,
  themeMaterial,
} from 'ag-grid-community';
import { PbcFile, Product } from '../../models/pbc-file';

ModuleRegistry.registerModules([AllCommunityModule]);

const DEFAULT_COL_DEF: ColDef<Product> = { filter: true, floatingFilter: true };
const COLUMN_TYPES: ColTypeDefs<Product> = {
  url: {
    cellRenderer: (params: any) => `<a href="${params.value}" target="_blank">${params.value}</a>`,
  },
};

@Component({
  imports: [MatCardModule, AgGridAngular],
  selector: 'app-table-card',
  styleUrl: './table-card.scss',
  templateUrl: './table-card.html',
})
export class TableCard {
  readonly pbcFile = input.required<PbcFile>();
  readonly filteredProducts = output<Product[]>();

  protected readonly options = computed<GridOptions<Product>>(() => ({
    rowData: this.pbcFile().products,
    columnDefs: this.pbcFile().products.length
      ? Object.keys(this.pbcFile().products[0]).map<ColDef>((k) => ({ field: k }))
      : [],
    defaultColDef: DEFAULT_COL_DEF,
    columnTypes: COLUMN_TYPES,
    autoSizeStrategy: { type: 'fitCellContents' },
    theme: themeMaterial,
    onFilterChanged: (event) => {
      const filtered: Product[] = [];

      event.api.forEachNodeAfterFilter((r) => filtered.push(r.data!));

      this.filteredProducts.emit(filtered);
    },
  }));
}
