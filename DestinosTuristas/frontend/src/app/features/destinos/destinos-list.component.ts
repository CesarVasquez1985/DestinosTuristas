import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DestinosService } from '../../services/destinos.service';
import { Destino } from '../../models/destino';

@Component({
  standalone: true,
  selector: 'app-destinos-list',
  imports: [CommonModule, RouterModule],
  template: `
  <div class="d-flex justify-content-between align-items-center mb-3">
    <h2>Destinos</h2>
    <a class="btn btn-primary" [routerLink]="['/destinos/nuevo']">Nuevo</a>
  </div>
  <div class="table-responsive">
    <table class="table table-striped">
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>País</th>
          <th>Costo</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        @for (d of destinos; track d.destinoId) {
          <tr>
            <td>{{ d.destinoId }}</td>
            <td><a [routerLink]="['/destinos', d.destinoId]">{{ d.nombre }}</a></td>
            <td>{{ d.pais }}</td>
            <td>{{ d.costo | currency:'USD':'symbol' }}</td>
            <td>
              <a class="btn btn-sm btn-outline-secondary me-2" [routerLink]="['/destinos/editar', d.destinoId]">Editar</a>
              <button class="btn btn-sm btn-outline-danger" (click)="confirmDelete(d)">Eliminar</button>
            </td>
          </tr>
        }
      </tbody>
    </table>
  </div>
  `
})
export class DestinosListComponent {
  private api = inject(DestinosService);
  destinos: Destino[] = [];

  ngOnInit() {
    this.load();
  }
  load() {
    this.api.getAll().subscribe(data => this.destinos = data);
  }
  confirmDelete(d: Destino) {
    import('sweetalert2').then(({ default: Swal }) => {
      Swal.fire({
        title: `Eliminar ${d.nombre}?`,
        text: 'Esta acción no se puede deshacer',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar'
      }).then(res => {
        if (res.isConfirmed && d.destinoId) {
          this.api.delete(d.destinoId).subscribe({
            next: () => {
              Swal.fire('Eliminado', 'El destino fue eliminado', 'success');
              this.load();
            },
            error: (err) => {
              Swal.fire('Error', err?.error?.title || 'No se pudo eliminar', 'error');
            }
          });
        }
      });
    });
  }
}
