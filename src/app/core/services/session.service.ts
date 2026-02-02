import { inject, Injectable } from '@angular/core';
import { ChatbotService } from './chatbot.service';
import { EventBusService } from './event-bus.service';
import { HttpClient } from '@angular/common/http';
import { switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  private chatBotService = inject(ChatbotService);
  public eventBusServie = inject(EventBusService);
  public http = inject(HttpClient);


  initiateSession(key: string, token: string) {
    this.chatBotService.getQRCode(key, token).subscribe({
      next: (res) => {
        console.log('Session initiated successfully:', res);
       this.eventBusServie.setGlobalSessionData(res);
      },
      error: (err) => {
        console.error('Error initiating session:', err);
      }
    });
  }

  getQRCode() {
  return this.http.get<any>('/api/instance/init').pipe(
    switchMap(response => {
      if (response.qrcode?.url) {
        return this.http.get(response.qrcode.url, { responseType: 'blob' });
      }
      throw new Error('QR Code URL não encontrada');
    })
  );
}

  getInstatnceInfo(sessionId: string) {
    return this.chatBotService.sessionStatus(sessionId);
  }

  terminateSession() {
    // Logic to terminate a user session
  }

  getSessionData() {
    // Logic to retrieve session data
  }
}
