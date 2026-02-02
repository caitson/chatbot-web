import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { identity, Observable, switchMap } from 'rxjs';
import { Environment } from '../../../env';
import { Instance, QRCodeBase64Response, QRCodeResponse, SessionResponse } from '../models/model';
import { Form, FormControl, FormGroup, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {

  url = Environment.URL;

  constructor(private httpClient: HttpClient) { }

  formNewSession: FormGroup = new FormGroup({
    key: new FormControl('', [Validators.required, Validators.minLength(5)]),
    // token: new FormControl()
  });

  initDefaultSession(){
    this.formNewSession.reset({
      key: '',
      // token: Environment.TOKEN
    })
  }
  sessionStart(sessionId: string): Observable<any> {
    return this.httpClient.get<any>(`${this.url}instance/init?key=${sessionId}`)
  }

  // getQRCode(sessionId: string, token: string): Observable<Blob> {
  //   return this.httpClient.get<any>(`${this.url}instance/init?key=${sessionId}&token=${token}`).pipe(
  //     switchMap(response => {
  //       if (response.qrcode?.url) {
  //         return this.httpClient.get(response.qrcode.url, { responseType: 'blob' });
  //       }
  //       throw new Error('QR Code URL não encontrada');
  //     })
  //   );
  // }

  getQRCode(key: string, token: string): Observable<QRCodeResponse> {
    return this.httpClient.get<QRCodeResponse>(`${this.url}instance/init`, {
      params: { key, token }
    });
  }

// getQRCodeBase64(key: string): Observable<QRCodeBase64Response> {
//     return this.httpClient.get<QRCodeBase64Response>(
//       `${this.url}instance/qrbase64`,
//       {
//         params: { key}
//       }
//     );
//   }

  getQRCodeBase64(key: string): Observable<QRCodeBase64Response> {
    return this.httpClient.get<QRCodeBase64Response>(
      `${this.url}instance/qrbase64`,
      {
        params: { key }
      }
    );
  }

   getQRCodeImage(url: string): Observable<Blob> {
    return this.httpClient.get(url, {
      responseType: 'blob'
    });
  }

  sessionRandomStart(): Observable<any> {
    return this.httpClient.get<any>(`${this.url}instance/init`)
  }

  sessionStatus(sessionId: string): Observable<any> {
    return this.httpClient.get<any>(`${this.url}session/status/${sessionId}`)
  }

  sessionList(): Observable<Instance> {
    return this.httpClient.get<Instance>(`${this.url}instance/list`)
  }

  getClassInfo(sessionId: string): Observable<any> {
    return this.httpClient.get<any>(`${this.url}client/getClassInfo/${sessionId}`)
  }


  getQrCode(sessionId: string): Observable<any> {
    return this.httpClient.get<any>(`${this.url}session/status/${sessionId}`)
  }

  listAllUtilisateur(): Observable<any[]> {
    return this.httpClient.get<any[]>(`${this.url}users`)
  }

  utilisateurById(id: number) {
    return this.httpClient.get<any>(`${this.url}users/${id}`);
  }

  utilisateurByEmail(email: string) {
    console.log(email);
    return this.httpClient.get<any>(`${this.url}users?email=${email}`)
  }

  utilisateurAuth(data: any) {
    return this.httpClient.post<any>(`${this.url}users`, { data })
  }

  ajouterUtilisateur(data_utilisateur: any) {
    console.log("DataUser ::: ", data_utilisateur)
    return this.httpClient.post<any>(`${this.url}users`, JSON.stringify(data_utilisateur))
  }

  modifierUtilisateur(id: number, data: any) {
    return this.httpClient.put<any>(`${this.url}users/${id}`, JSON.stringify(data));
  }

  modifierEtatUtilisateur(id: number, etat: boolean): Observable<any> {
    return this.httpClient.put<any>(`${this.url}users/${id}`, JSON.stringify(etat))
  }

  deleteUtilisateur(id: number) {
    return this.httpClient.delete<any>(`${this.url}users/${id}`)
  }

}
