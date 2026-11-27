import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'joinComma',
})
export class JoinCommaPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
