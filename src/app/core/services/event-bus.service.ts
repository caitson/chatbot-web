import { Injectable } from '@angular/core';
import { BehaviorSubject, filter, map, Subject, Subscription } from 'rxjs';
import { StorageService } from './storage.service';
import { GlobalString } from '../models/global-string';

@Injectable({
  providedIn: 'root'
})
export class EventBusService {
  // private subject$ = new Subject<EventData>();
  time: number = 0;
  // interval: NodeJS.Timeout | undefined;
  public pageName: BehaviorSubject<any> = new BehaviorSubject<string>('');
  public isLoading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  public siteData: BehaviorSubject<any> = new BehaviorSubject<any>('');

  // public elementNavHistorique: NavContent[] = [];
  // navToBack?: NavContent;
  currentRoot: any = null;
  canNavigateUp: boolean = false;
  currentPath!: string;

  public globalSerssionData: BehaviorSubject<any> = new BehaviorSubject<any>(null);

  constructor(
    private storageService: StorageService,
  ) {}

  // emit(event: EventData) {
  //   this.subject$.next(event);
  // }

  initList(){
    this.pageName.next('')
  }

  setGlobalSessionData(data: any){
    this.globalSerssionData.next(data);
  }

  getGlobalSessionData(){
    return this.globalSerssionData.asObservable();
  }

  deleteGlobalSessionData(){
    this.globalSerssionData.next(null);
  }



  // on(eventName: string, action: any): Subscription {
  //   return this.subject$
  //     .pipe(
  //       filter((e: EventData) => e.name === eventName),
  //       map((e: EventData) => e['value'])
  //     )
  //     .subscribe(action);
  // }

  // startTimer() {
  //   this.interval = setInterval(() => {
  //     if (this.time === 0) {
  //       this.time++;
  //     } else {
  //       this.time++;
  //     }
  //   }, 1000);
  // }

  // pauseTimer() {
  //   clearInterval(this.interval);
  // }



  pushToPath(path: string, folderName: string) {
    let p = path ? path : '';
    let split = path?.split(' ❯ ');
    // console.log('Caminho 1 ::: ', split);
    if (!split?.includes(folderName)) {
      p += `${folderName} ❯ `;
    }
    // console.log('Caminho 1 ::: ', split);
    return p;
  }

  popFromPath(path: string) {
    let p = path ? path : '';
    let split = p.split(' ❯ ');

    split.splice(split.length - 2, 1);
    p = split.join(' ❯ ');
    return p;
  }

}
