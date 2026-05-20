import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Proizvod {
  id?: number;
  naziv: string;
  cena: number;
  slikaUrl: string;
  kategorija?: {
    id: number;
    naziv: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ProizvodService {
  
  private apiUrl = 'http://localhost:8080/api/proizvodi';

  constructor(private http: HttpClient) { }

  getProizvodi(): Observable<Proizvod[]> {
    return this.http.get<Proizvod[]>(this.apiUrl);
  }
}