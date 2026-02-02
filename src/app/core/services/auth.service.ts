import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Observable, catchError } from 'rxjs';
import { ApiService } from './api.service';
import { UserModel } from '../models/model';
import { Environment } from '../../../env';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  url = Environment.URL;

  constructor(private httpClient: HttpClient, private apiService: ApiService) { }

  form: FormGroup = new FormGroup({
    id: new FormControl(null),
    firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    UserModelname: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email, Validators.minLength(5)]),
    password: new FormControl('', [Validators.required, Validators.minLength(4)]),
    filiale: new FormControl('', Validators.minLength(3)),
    enabled: new FormControl(''),
    phoneNumber: new FormControl('', Validators.required), //, [Validators.required, Validators.minLength(9)]
    isPermanent: new FormControl(false),
    type: new FormControl(''),
    role: new FormControl(''),
    token: new FormControl('')
  });

  initializeFormGroup() {
    this.form.setValue({
      id: '',
      firstName: '',
      lastName: '',
      UserModelname: '',
      email: '',
      password: '',
      filiale: '',
      enabled: '',
      phoneNumber: '',
      isPermanent: '',
      type: '',
      role: '',
      token: ''
    });
  }

  listAllUtilisateur(): Observable<UserModel[]> {
    return this.httpClient.get<UserModel[]>(`${this.url}UserModels`).pipe(catchError(this.apiService.errorHandler))
  }

  utilisateurById(id: number){
    return this.httpClient.get<UserModel>(`${this.url}UserModels/${id}`).pipe(catchError(this.apiService.errorHandler))
  }

  utilisateurByEmail(email: string){
    console.log(email);
    return this.httpClient.get<UserModel>(`${this.url}UserModels?email=${email}`).pipe(catchError(this.apiService.errorHandler))
  }

  utilisateurAuth(data: any){
    return this.httpClient.post<UserModel>(`${this.url}UserModels`, { data }).pipe(catchError(this.apiService.errorHandler))
  }

  ajouterUtilisateur(data_utilisateur: UserModel){
    console.log("DataUserModel ::: ",data_utilisateur)
    return this.httpClient.post<UserModel>(`${this.url}UserModels`, JSON.stringify(data_utilisateur)).pipe(catchError(this.apiService.errorHandler))
  }

  modifierUtilisateur(id: number, data: UserModel){
    return this.httpClient.put<UserModel>(`${this.url}UserModels/${id}`, JSON.stringify(data)).pipe(catchError(this.apiService.errorHandler));
  }

  modifierEtatUtilisateur(id: number, etat: boolean): Observable<UserModel>{
    return this.httpClient.put<UserModel>(`${this.url}UserModels/${id}`, JSON.stringify(etat)).pipe(catchError(this.apiService.errorHandler))
  }

  deleteUtilisateur(id: number){
    return this.httpClient.delete<UserModel>(`${this.url}UserModels/${id}`).pipe(catchError(this.apiService.errorHandler))
  }

}
