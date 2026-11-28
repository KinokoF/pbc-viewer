import { afterRenderEffect, Directive, ElementRef, inject, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

@Directive({
  selector: 'input[type=file][formField]',
  host: { '(change)': 'value.set(element.files!.item(0))' },
})
export class FileFormField implements FormValueControl<File | null> {
  readonly value = model<File | null>(null);

  protected readonly element = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;

  constructor() {
    afterRenderEffect(() => {
      const file = this.value();

      if (file !== this.element.files!.item(0)) {
        const transfer = new DataTransfer();

        if (file) {
          transfer.items.add(file);
        }

        this.element.files = transfer.files;
      }
    });
  }
}
