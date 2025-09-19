import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { Reserva } from '../models/reserva';

@Injectable({ providedIn: 'root' })
export class ReservasService {
  private base = '/api/reservas';
  private storageKey = 'reservas-fallback';
  constructor(private http: HttpClient) {}

  getAll(): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(`${this.base}`).pipe(
      catchError(() => of(this.loadLocal()))
    );
  }
  create(data: Omit<Reserva, 'reservaId'>): Observable<Reserva> {
    return this.http.post<Reserva>(`${this.base}`, data).pipe(
      catchError(() => {
        const items = this.loadLocal();
        const nextId = (items.at(-1)?.reservaId || 0) + 1;
        const saved: Reserva = { ...data, reservaId: nextId };
        items.push(saved);
        this.saveLocal(items);
        return of(saved);
      })
    );
  }

  private loadLocal(): Reserva[] {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    } catch {
      return [];
    }
  }
  private saveLocal(items: Reserva[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }
}
