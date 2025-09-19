import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Turista } from '../models/turista';

@Injectable({ providedIn: 'root' })
export class TuristasService {
  private base = '/api/turistas';
  constructor(private http: HttpClient) {}

  getAll(): Observable<Turista[]> {
    return this.http.get<Turista[]>(`${this.base}`);
  }
  getById(id: number): Observable<Turista> {
    return this.http.get<Turista>(`${this.base}/${id}`);
  }
  create(data: Omit<Turista, 'turistaId'>): Observable<Turista> {
    return this.http.post<Turista>(`${this.base}`, data);
  }
  update(id: number, data: Omit<Turista, 'turistaId'>): Observable<void> {
    return this.http.put<void>(`${this.base}/${id}`, data);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
