import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'orUnset',
})
export class OrUnsetPipe implements PipeTransform {
  transform<T>(value: T | null | undefined): T | string {
    return value ?? '<unset>';
  }
}
