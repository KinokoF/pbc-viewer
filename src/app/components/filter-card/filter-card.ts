import { DecimalPipe, UpperCasePipe } from '@angular/common';
import { Component, computed, input, Signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CpuFilter, DriveFilter, GpuFilter, PbcFile } from '../../models/pbc-file';
import { JoinCommaPipe } from '../../pipes/join-comma-pipe';
import { OrUnsetPipe } from '../../pipes/or-unset-pipe';

@Component({
  imports: [UpperCasePipe, DecimalPipe, MatCardModule, OrUnsetPipe, JoinCommaPipe],
  selector: 'app-filter-card',
  styleUrl: './filter-card.scss',
  templateUrl: './filter-card.html',
})
export class FilterCard {
  readonly pbcFile = input.required<PbcFile>();

  protected readonly filter = computed(() => this.pbcFile().filter);
  protected readonly cpuFilter = this.filter as Signal<CpuFilter>;
  protected readonly gpuFilter = this.filter as Signal<GpuFilter>;
  protected readonly driveFilter = this.filter as Signal<DriveFilter>;
}
