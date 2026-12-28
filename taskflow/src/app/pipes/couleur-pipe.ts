import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'couleur',
})
export class CouleurPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
