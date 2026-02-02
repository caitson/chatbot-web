import { Injectable } from '@angular/core';
import { Role } from '../models/model';
import { GlobalString } from './global-string';
import  *  as CryptoJS from  'crypto-js';


@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  public saveData(key: string, value: any) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  public getData(key: string) {
    return localStorage.getItem(key)
  }
  public removeData(key: string) {
    localStorage.removeItem(key);
  }

  public saveDataCrypto(key: string, value: string) {
    localStorage.setItem(key, this.encrypt(value));
  }

  public getDataCrypto(key: string) {
    let data = localStorage.getItem(key) || "";
    if(data !== null && data !== undefined && data !== '' ){
      return JSON.parse(this.decrypt(data));
    }
    return '{}';
  }

  isloggedin(){
    return localStorage.getItem('username') != null;
  }

  async isAdmin() {
    if (this.currentUser() === '{}'){
      return false
    }
    return this.currentUser()?.role === Role?.Admin;
  }

  currentUser() {
    let data = localStorage.getItem('user') || '{}';
    if (data === '{}') {
      return data;
    };
    return JSON.parse(this.decrypt(data));
  }

  public clearData(key:any) {
    localStorage.setItem(key, '{}')
    localStorage.clear();
  }

  private encrypt(txt: string): string {
    return CryptoJS.AES.encrypt(txt, GlobalString.KEY_CRYPTO).toString();
  }

  private decrypt(txtToDecrypt: string) {
    return CryptoJS.AES.decrypt(txtToDecrypt, GlobalString.KEY_CRYPTO).toString(CryptoJS.enc.Utf8);
  }

}
