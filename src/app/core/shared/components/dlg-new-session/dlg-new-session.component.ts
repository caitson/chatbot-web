import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnDestroy, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MaterialModule } from '../../../material/material.module';
import { SessionService } from '../../../services/session.service';
import { Environment } from '../../../../../env';
import { ChatbotService } from '../../../services/chatbot.service';
import { QRCodeResponse, QRCodeState } from '../../../models/model';
import { catchError, finalize, interval, map, Observable, of, startWith, Subject, switchMap, takeUntil, takeWhile } from 'rxjs';

@Component({
  selector: 'app-dlg-new-session',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './dlg-new-session.component.html',
  styleUrl: './dlg-new-session.component.scss'
})
export class DlgNewSessionComponent implements OnInit, OnDestroy {

  public chatbotService = inject(ChatbotService);
  public dialogData = inject<{ qrCodeUrl: string }>(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<DlgNewSessionComponent>);

  qrCodeUrl: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  shouldContinuePolling = true;

  private destroy$ = new Subject<void>();
  refreshInterval = 15000;
  env = Environment;

  qrCodeState$: Observable<QRCodeState> = of({
    isLoading: true,
    qrCodeUrl: undefined,
    error: undefined
  });

  ngOnInit(): void {
    this.qrCodeState$ = this.startQRCodePolling();
    this.chatbotService.initDefaultSession()
    //this.initSession();
  }

  ngOnDestroy(): void {
    this.shouldContinuePolling = false;
    this.destroy$.next();
    this.destroy$.complete();

    console.log('DlgNewSessionComponent destroyed');
  }

  registrar(): void {
    console.log('Registrar clicked');
    const { key } = this.chatbotService.formNewSession.value;
    this.initSession(key);
  }

  annular(): void {
    this.clcoseDialog(false)
  }

  private startQRCodePolling(key: string = Environment.KEY, token: string = Environment.TOKEN): Observable<QRCodeState> {
    return interval(this.refreshInterval).pipe(
      startWith(0),
      takeWhile(() => this.shouldContinuePolling),
      switchMap(() => this.loadQRCode(key, token)),
      takeUntil(this.destroy$),
      finalize(() => {
        console.log('QR Code polling stopped');
      })
    );
  }

  private loadQRCode(key: string, token: string): Observable<QRCodeState> {
    return this.chatbotService.getQRCodeBase64(key).pipe(
      map(response => {
        console.log('Response LoadQRCode :: ', response)
        if (!response.error && response.qrcode.trim() === '') {
          this.stopPollingOnError()
          //this.initSession()
          // return ({
          //   isLoading: false,
          //   qrCodeUrl: undefined,
          //   error: true
          // } as QRCodeState)
        }
        return {
          isLoading: false,
          qrCodeUrl: `${response.qrcode}`,
          error: false
        } as QRCodeState;
      }),
      catchError(error => {
        console.error('Error loading QR Code:', error);
        this.stopPollingOnError();
        return of({
          isLoading: false,
          qrCodeUrl: undefined,
          error: true
        } as QRCodeState);
      }),
      // startWith(
      //   {
      //     isLoading: false,
      //     qrCodeUrl: undefined,
      //     error: true
      //   } as QRCodeState
      // )
    );
  }

  private stopPollingOnError(): void {
    console.log('Parando polling devido a erro crítico');
    this.shouldContinuePolling = false;
    this.destroy$.next();
    this.destroy$.complete();

    // setTimeout(() => {
    //   this.closeDialogOnError();
    // }, 5000);
  }

  initSession(key: string) {
    console.log("initSession :::::>>>>")
    this.isLoading = true;
    this.chatbotService.sessionStart(key).subscribe({
      next: (done) => {
        console.log("Done :: ", done)
        this.shouldContinuePolling = true;
        this.qrCodeState$ = this.startQRCodePolling(key);
        this.isLoading = false;
        this.clcoseDialog(true)
        this.chatbotService.initDefaultSession()
      },
      error: (error) => {
        console.error('Error :: ', error)
        this.isLoading = false;
        this.clcoseDialog(false)
      }
    })
  }

  clcoseDialog(etat: boolean){
    this.dialogRef.close({sucess: etat});
  }

}
