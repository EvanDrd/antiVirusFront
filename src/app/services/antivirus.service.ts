import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Antivirus {
  id?: number;
  name: string;
  price: number;
  description: string;
  features: string;
}


@Injectable({
  providedIn: 'root'
})
export class AntivirusService {
  private apiUrl = 'http://localhost:8080/api/antivirus';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Antivirus[]> {
    return this.http.get<Antivirus[]>(this.apiUrl);
  }

  addAntivirus(antivirus: Antivirus): Observable<Antivirus> {
    return this.http.post<Antivirus>(this.apiUrl, antivirus);
  }
}
