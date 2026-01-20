import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BackendService {

  constructor(private http: HttpClient) { }

  private apiUrl = 'http://localhost:8080'; 

   obtenerMensaje(): Observable<any> {
    return this.http.get(`${this.apiUrl}/mensaje`);
  }

  obtenerPerfil(): Observable<any> {
    return this.http.get(`${this.apiUrl}/perfil`);
  }
}
