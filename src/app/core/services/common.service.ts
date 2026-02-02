import { Injectable } from '@angular/core';
import { IndividualConfig, ToastrService } from 'ngx-toastr';
import { GlobalService } from './global.service';
import { GlobalString } from '../models/global-string';

@Injectable({
  providedIn: 'root'
})

export class CommonService {

  config = { timeOut: 5000, closeButton: true } as IndividualConfig

  constructor(private toastr: ToastrService, public globalService: GlobalService) {
    this.toastr.toastrConfig.enableHtml = true;
   }

  showSuccess(message: string){
    this.toastr.show(
      message,
      GlobalString.TITLE_SUCCESS,
      this.config,
      GlobalString.SUCCESS
    );
  }

  showError(message: string){
      this.toastr.show(
        message,
        GlobalString.TITLE_ERROR,
        this.config,
        GlobalString.ERROR
      );
  }

  showInfo(message: string){
      this.toastr.show(
        message,
        GlobalString.TITLE_INFO,
        this.config,
        GlobalString.INFO
      );
  }

  showWarning(message: string){
      this.toastr.show(
        message,
        GlobalString.TITLE_WARNING,
        this.config,
        GlobalString.WARNING
      );
  }

  // logout() {
  //   this.globalService
  //     .openDialogLogout("Etes-vous sûr de vouloir quitter l'application ?")
  //     .afterClosed()
  //     .subscribe((res: any) => {
  //       if (res) {
  //         return;
  //       }
  //     });
  // }


}
