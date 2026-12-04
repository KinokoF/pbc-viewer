import { DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { PbcFile } from '../../models/pbc-file';
import { YesNoPipe } from '../../pipes/yes-no-pipe';

@Component({
  imports: [UpperCasePipe, DatePipe, DecimalPipe, MatCardModule, YesNoPipe],
  selector: 'app-info-card',
  styleUrl: './info-card.scss',
  templateUrl: './info-card.html',
})
export class InfoCard {
  readonly pbcFile = input.required<PbcFile>();
}
