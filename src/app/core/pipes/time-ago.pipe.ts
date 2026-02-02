import { ChangeDetectorRef, NgZone, Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo'
})
export class TimeAgoPipe implements PipeTransform {
  private timer!: number | null;

  // constructor(private changeDetectorRef: ChangeDetectorRef, private ngZone: NgZone) {}

  transform(value:string) {

    if (value) {
      let expiryDate = +new Date(value)
      let now = +new Date()
      let seconds = (expiryDate - now) / 1000;
      let sign = Math.sign(seconds)
      let suffix = "left"
      if(sign === -1 ){
        seconds = Math.floor(seconds*sign)
        suffix = "ago"
      }
      const intervals = {
        'year': 31536000,
        'month': 2592000,
        'week': 604800,
        'day': 86400,
        'hour': 3600,
        'minute': 60,
        'second': 1
      };
      const allInterval = ['year', 'month','week','day', 'hour', 'minute', 'second'];
      let counter;
      for (let i of allInterval) {
        counter = Math.floor(seconds / intervals[i]);
        let toReturn: string = ""
        if (counter > 0) {
            toReturn += this.calculateTime(counter, i);
            let timeLeft = seconds - counter * intervals[i]
            let index = allInterval.indexOf(i)+1
            i = allInterval[index];
            if(index > 6 ){
              return toReturn+ suffix
            }
            counter = Math.floor(timeLeft / intervals[i]);
            toReturn= toReturn + " "+this.calculateTime(counter, i) + " " + suffix;
            return toReturn;
        }

      }
    }
    return value;
  }

  calculateTime(counter : number, timeUnit : string ){
    if (counter === 1) {
      return counter + ' ' +timeUnit; // singular (1 hours ago)
    } else {

      let toReturn = counter + ' ' + timeUnit + 's ';
      return toReturn; // plural (2 hours ago)
    }

  }
}
