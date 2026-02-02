import { Injectable } from '@angular/core';
import { throwError } from 'rxjs';
import { Environment } from '../../../env';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor() { }

  get url(){
    return Environment.URL;
  }

  errorHandler(error: any){
    console.log("Error ::: ",error);

    let errorMessage = '';
    if(error.error instanceof ErrorEvent){
      errorMessage = error.error.message;
    } else {
      errorMessage = `Error code : ${error.status}\nMessage: ${error.message}`
    }
    console.log(errorMessage);
    return throwError(errorMessage);
  }

}
