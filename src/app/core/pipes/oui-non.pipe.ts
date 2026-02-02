import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ouiNon',
  standalone: true
})
export class OuiNonPipe implements PipeTransform {

  transform(value: boolean): string {
    return value ? 'Oui' : 'Non';
  }

}
