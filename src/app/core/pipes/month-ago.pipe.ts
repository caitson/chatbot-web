import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'monthAgo'
})
export class MonthAgoPipe implements PipeTransform {

  transform(value: any): any {
    if (value) {
        const seconds = Math.floor((+new Date() - +new Date(value)) / 1000);
        if (seconds < 29)
            return 'Just now';
        const intervals: { [key: string]: number } = {
            'Year': 31536000,
            'Month': 2592000,
            'Week': 604800,
            'Day': 86400,
            'Hour': 3600,
            'Minute': 60,
            'Second': 1
        };
        let counter;
        for (const i in intervals) {
            counter = Math.floor(seconds / intervals[i]);
            if (counter > 0)
                if (counter === 1) {
                    return counter + ' ' + i;
                } else {
                    return counter + ' ' + i + 's';
                }
        }
    }
    return value;
  }
}
