import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ReservasService } from '../../services/reservas.service';
import { DestinosService } from '../../services/destinos.service';
import { TuristasService } from '../../services/turistas.service';
import { Destino } from '../../models/destino';
import { Turista } from '../../models/turista';

@Component({
  standalone: true,
  selector: 'app-reserva-form',
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
  <h2>Nueva Reserva</h2>
  <form (ngSubmit)="save()" #f="ngForm" class="mt-3">
    <div class="row g-3">
      <div class="col-md-6">
        <label class="form-label">Turista</label>
        <select class="form-select" name="turistaId" [(ngModel)]="turistaId" required>
          <option [ngValue]="null">Seleccione...</option>
          @for (t of turistas; track t.turistaId) {
            <option [ngValue]="t.turistaId">{{ t.nombre }} {{ t.apellido }}</option>
          }
        </select>
      </div>
      <div class="col-md-6">
        <label class="form-label">Destino</label>
        <select class="form-select" name="destinoId" [(ngModel)]="destinoId" required>
          <option [ngValue]="null">Seleccione...</option>
          @for (d of destinos; track d.destinoId) {
            <option [ngValue]="d.destinoId">{{ d.nombre }} - {{ d.costo | currency:'USD' }}</option>
          }
        </select>
      </div>
      <div class="col-md-6">
        <label class="form-label">Fecha Inicio</label>
        <input class="form-control" type="date" name="fechaInicio" [(ngModel)]="fechaInicio" required />
      </div>
      <div class="col-md-6">
        <label class="form-label">Fecha Fin</label>
        <input class="form-control" type="date" name="fechaFin" [(ngModel)]="fechaFin" required />
      </div>
    </div>
    <div class="mt-3 d-flex gap-2">
      <button class="btn btn-primary" [disabled]="f.invalid">Reservar</button>
      <a class="btn btn-secondary" [routerLink]="['/']">Cancelar</a>
    </div>
  </form>
  `
})
export class ReservaFormComponent {
  private reservas = inject(ReservasService);
  private destinosApi = inject(DestinosService);
  private turistasApi = inject(TuristasService);
  private router = inject(Router);

  destinos: Destino[] = [];
  turistas: Turista[] = [];

  turistaId: number | null = null;
  destinoId: number | null = null;
  fechaInicio = '';
  fechaFin = '';

  ngOnInit() {
    this.destinosApi.getAll().subscribe(d => this.destinos = d);
    this.turistasApi.getAll().subscribe(t => this.turistas = t);
  }

  save() {
    if (!this.turistaId || !this.destinoId) return;
    const payload = {
      turistaId: this.turistaId,
      destinoId: this.destinoId,
      fechaInicio: this.fechaInicio,
      fechaFin: this.fechaFin
    };
    import('sweetalert2').then(({ default: Swal }) => {
      Swal.fire({
        title: 'Confirmar reserva',
        text: '¿Desea confirmar la reserva?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Confirmar'
      }).then(res => {
        if (res.isConfirmed) {
          (this.reservas.create(payload) as any).subscribe({
            next: () => {
              Swal.fire('Éxito', 'Reserva registrada', 'success');
              this.router.navigate(['/']);
            },
            error: (err: any) => {
              Swal.fire('Error', err?.error?.title || 'No se pudo registrar', 'error');
            }
          });
        }
      });
    });
  }
}
