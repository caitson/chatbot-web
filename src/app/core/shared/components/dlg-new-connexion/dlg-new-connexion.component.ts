import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnDestroy, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { catchError, finalize, interval, map, Observable, of, startWith, Subject, switchMap, takeUntil, takeWhile } from 'rxjs';
import { MatSelectChange } from '@angular/material/select';
import { MaterialModule } from '../../../material/material.module';
import { DlgNewSessionComponent } from '../dlg-new-session/dlg-new-session.component';
import { Environment } from '../../../../../env';
import { SessionResponse, QRCodeState, Instance, DataInst } from '../../../models/model';
import { ChatbotService } from '../../../services/chatbot.service';

@Component({
  selector: 'app-dlg-new-connexion',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './dlg-new-connexion.component.html',
  styleUrl: './dlg-new-connexion.component.scss'
})
export class DlgNewConnexionComponent {
  public chatbotService = inject(ChatbotService);
  public dialogData = inject<{ qrCodeUrl: string }>(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<DlgNewSessionComponent>);

  qrCodeUrl: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  shouldContinuePolling = true;
  sessionList: Instance | undefined;

  private destroy$ = new Subject<void>();
  refreshInterval = 15000;
  env = Environment;
  // selectedSessionKey: string = '';
  selectedSession: DataInst = { instance_key: '', phone_connected: false, user: {} };

  qrCodeState$: Observable<QRCodeState> = of({
    isLoading: true,
    qrCodeUrl: undefined,
    error: undefined
  });

  ngOnInit(): void {
    this.laodAllSession()
    ///this.qrCodeState$ = this.startQRCodePolling();

    //this.initSession();
  }

  ngOnDestroy(): void {
    this.shouldContinuePolling = false;
    this.destroy$.next();
    this.destroy$.complete();

    console.log('DlgNewSessionComponent destroyed');
  }

  registrar(): void {
    this.clcoseDialog(false)
  }

  annular(): void {
    this.clcoseDialog(false)
  }

  onSessionSelected(event: MatSelectChange): void {
    this.selectedSession = event.value;

    if (this.selectedSession) {
      this.handleSelectedSession(this.selectedSession);
    }
  }

  private handleSelectedSession(session: any): void {
    //console.log('Processando sessão selecionada:', session);

    this.destroy$.next();

    if (session.phone_connected) {
      this.showSessionInfo(session);
    } else {
      this.checkSessionState(session.instance_key);
    }
  }

  private checkSessionState(key: string): void {
    this.chatbotService.sessionStatus(key).subscribe({
      next: (status) => {
        console.log("CheckSessionState :: ",status)
        if (status.connected) {
          this.showSessionInfo(status);
        } else {
          this.startPollingWithKey(key);
        }
      },
      error: (error) => {
        console.error('Erro ao verificar estado da sessão:', error);
        this.startPollingWithKey(key);
      }
    });
  }

  private startQRCodePolling(key: string): Observable<QRCodeState> {
    return interval(this.refreshInterval).pipe(
      startWith(0),
      takeWhile(() => this.shouldContinuePolling),
      switchMap(() => {
        console.log('Polling para sessão:', key);
        return this.loadQRCode(key);
      }),
      takeUntil(this.destroy$),
      finalize(() => {
        console.log('QR Code polling stopped');
      })
    );
  }

  private startPollingWithKey(key: string): void {
    this.destroy$.next();
    this.destroy$ = new Subject<void>();
    this.qrCodeState$ = this.startQRCodePolling(key);
  }

  private showSessionInfo(session: any): void {
    // Atualiza o estado para mostrar informações da sessão conectada
    this.qrCodeState$ = of({
      isLoading: false,
      connected: true,
      sessionInfo: session,
      message: `Sessão "${session.instance_key}" já está conectada`,
      timestamp: new Date()
    } as QRCodeState);
  }

  // private reconnectSession(session: any): void {
  //   console.log('ReconnectSession :: ',session)
  //   this.qrCodeState$ = of({
  //     isLoading: true,
  //     message: `Reconectando sessão "${session.instance_key}"...`
  //   } as QRCodeState);
  //   console.log('Reconnexion ::: ',session)
  //   // Simula reconexão (substitua por chamada real à API)
  //   setTimeout(() => {
  //     this.startPollingForSession(session.instance_key);
  //   }, 1000);
  // }

  private loadQRCode(key: string): Observable<QRCodeState> {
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
    this.chatbotService.sessionStart(key).subscribe({
      next: (done) => {
        console.log("Done :: ", done)
        this.shouldContinuePolling = true;
        this.qrCodeState$ = this.startQRCodePolling(key);
      },
      error: (error) => {
        console.error('Error :: ', error)
      }
    })
  }

  clcoseDialog(etat: boolean) {
    this.dialogRef.close({ sucess: etat });
  }

  laodAllSession() {
    this.chatbotService.sessionList().subscribe({
      next: (done) => {
        this.sessionList = done;
      },
      error: (error) => {
      }
    })
  }

}
