import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { ApiService } from './api.service';
import { Environment } from '../../../env';
import { Langue, PlatformModel, SystemModel, TypePublic } from './model';
import { MenuItemModel } from '../models/model';

@Injectable({
  providedIn: 'root'
})
export class UtilsService {

  url = Environment.URL;

  constructor(private httpClient: HttpClient, private apiSerivce: ApiService) { }

  listLangue(): Observable<Langue[]> {
    return this.httpClient.get<Langue[]>(`${this.url}languages`).pipe(catchError(this.apiSerivce.errorHandler));
  }

  loadMenuItem(): Observable<MenuItemModel[]>{
    return this.httpClient.get<MenuItemModel[]>(`${this.url}menu-admin?enabled=true`).pipe(catchError(this.apiSerivce.errorHandler));
  }

  loadSystem(): Observable<SystemModel[]>{
    return this.httpClient.get<SystemModel[]>(`${this.url}system?etat=true`).pipe(catchError(this.apiSerivce.errorHandler));
  }

  loadPlaftorm(): Observable<PlatformModel[]>{
    return this.httpClient.get<PlatformModel[]>(`${this.url}platform?etat=true`).pipe(catchError(this.apiSerivce.errorHandler));
  }

  loadTypePublic(): Observable<TypePublic[]>{
    return this.httpClient.get<TypePublic[]>(`${this.url}types?etat=true`).pipe(catchError(this.apiSerivce.errorHandler));
  }

 menuAdmin: MenuItemModel[] = [
  {
    icon: "dashboard",
    label: "Inicio",
    routing: "/dashboard",
    enabled: true,
    subItem: []
  },
  {
    icon: "local_library",
    label: "Cliente", // Corrigido "Clicente" para "Cliente"
    routing: "/cliente",
    enabled: true,
    subItem: []
  },
  {
    icon: "contact_support",
    label: "Suporte", // Corrigido "Support" para "Suporte" (em português)
    routing: "/ajuda",
    enabled: true,
    subItem: []
  },
  {
    icon: "update",
    label: "Histórico", // Corrigido "Hisotrico" para "Histórico"
    routing: "/historico",
    enabled: true,
    subItem: []
  }
];

}
