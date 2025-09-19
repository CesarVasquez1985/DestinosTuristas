import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Destino } from '../models/destino';

@Injectable({ providedIn: 'root' })
export class DestinosService {
  private base = '/api/destinos';
  constructor(private http: HttpClient) {}

  getAll(): Observable<Destino[]> {
    return this.http.get<Destino[]>(`${this.base}`);
  }
  getById(id: number): Observable<Destino> {
    return this.http.get<Destino>(`${this.base}/${id}`);
  }
  create(data: Omit<Destino, 'destinoId'>): Observable<Destino> {
    return this.http.post<Destino>(`${this.base}`, data);
  }
  update(id: number, data: Omit<Destino, 'destinoId'>): Observable<void> {
    return this.http.put<void>(`${this.base}/${id}`, data);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
