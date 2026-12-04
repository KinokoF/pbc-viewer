import { Component, computed, output, signal } from '@angular/core';
import { form, FormField, FormRoot, requiredError, validate } from '@angular/forms/signals';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FileFormField } from '../../directives/file-form-field';

export interface OpenModel {
  url: string;
  file: File | null;
}

const URLS = [
  { value: 'https://pbc.serverchan.org/out/CPUs_IT.json', name: 'CPUs (IT)' },
  { value: 'https://pbc.serverchan.org/out/GPUs_IT.json', name: 'GPUs (IT)' },
  { value: 'https://pbc.serverchan.org/out/SSDs_IT.json', name: 'SSDs (IT)' },
  { value: 'https://pbc.serverchan.org/out/HDDs_IT.json', name: 'HDDs (IT)' },
];

const EMPTY: OpenModel = { url: '', file: null };

@Component({
  imports: [
    FormRoot,
    FormField,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatButtonModule,
    FileFormField,
  ],
  selector: 'app-open-card',
  styleUrl: './open-card.scss',
  templateUrl: './open-card.html',
})
export class OpenCard {
  readonly submitted = output<OpenModel>();

  private readonly model = signal(EMPTY);

  protected readonly options = computed(() =>
    URLS.filter((u) => u.value.includes(this.model().url) || u.name.includes(this.model().url)),
  );
  protected readonly form = form(
    this.model,
    (p) => validate(p, (ctx) => (ctx.value().url || ctx.value().file ? null : requiredError())),
    { submission: { action: async () => this.submitted.emit(this.model()) } },
  );

  reset(): void {
    this.form().reset(EMPTY);
  }
}
