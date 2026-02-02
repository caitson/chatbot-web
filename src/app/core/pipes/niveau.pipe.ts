import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'niveau',
})
export class NiveauPipe implements PipeTransform {
  transform(value: string): string {
    switch (value) {
      case 'NIVEAU_1':
        return 'Level 1';
      case 'NIVEAU_2':
        return 'Level 2';
      case 'NIVEAU_3':
        return 'Level 3';
      default:
        return 'Unknown Level';
    }
  }
}
