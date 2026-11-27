import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'orUnset',
})
export class OrUnsetPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
