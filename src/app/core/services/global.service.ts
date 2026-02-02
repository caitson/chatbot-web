import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ApiService } from './api.service';
import { Observable, catchError } from 'rxjs';
import { StorageService } from './storage.service';
import { Langue } from './model';
import { DlgConfirmerComponent } from '../components/dlg-confirmer/dlg-confirmer.component';
import { MatLogoutComponent } from '../components/mat-logout/mat-logout.component';

@Injectable({
  providedIn: 'root'
})
export class  GlobalService {

  // selected: string = 'fr';
  icon_lang = './assets/lg/ic_flag_pt.png';

  constructor(
      private dialog: MatDialog,
      // public translate: TranslateService,
      private store: StorageService
      ) {
    // this.translate.addLangs(['fr', 'en', 'pt'])
    // // this.translate.setDefaultLang('fr');
    // translate.getDefaultLang();
  }

  openDialogLogout(msg: any){
    return this.dialog.open(MatLogoutComponent, {
      width: '390px',
      panelClass: 'confirm-dialog-container',
      disableClose: true,
      position: { top: "20%" },
      data :{
        message : msg
      }
    });
  }

  openDialogConfirmer(msg: any){
    return this.dialog.open(DlgConfirmerComponent, {
      width: '390px',
      panelClass: 'confirm-dialog-container',
      disableClose: true,
      position: { top: "20%" },
      data :{
        message : msg
      }
    });
  }


  startCountDown(duration: any) {
    let secondsRemaining = duration;
    let min = 0;
    let sec = 0;

    let countInterval = setInterval(()=> {
      min = (secondsRemaining / 60);
      sec = (secondsRemaining % 60);
      secondsRemaining = secondsRemaining - 1;
      if (secondsRemaining < 0) {
        clearInterval(countInterval)
      };
      console.log("Counter ::: ",secondsRemaining)
    }, 1000);

  }

  capitalizeFirstLetter(str: string): string {
    return str.slice(0, 1).toUpperCase() + str.slice(1);
  }

  async setLange(lang: Langue){
  //   this.translate.use(lang.countryCode);
  //   this.translate.setDefaultLang(lang.countryCode);
  //   this.store.saveData("lg", lang);
  }

  onCountrySelected(lang: string) {
    console.log("Langue ::: ",lang);
    // this.translate.use(lang)
  }

  scrollToTop() {
    (function smoothscroll() {
      const currentScroll = document.documentElement.scrollTop || document.body.scrollTop;
      if (currentScroll > 0) {
        window.requestAnimationFrame(smoothscroll);
        window.scrollTo(0, currentScroll - (currentScroll / 5));
      }
    })();
  }

}
