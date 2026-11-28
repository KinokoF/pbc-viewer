import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'joinComma',
})
export class JoinCommaPipe implements PipeTransform {
  transform(value: any[] | null | undefined): string | null | undefined {
    return value?.join(', ');
  }
}
