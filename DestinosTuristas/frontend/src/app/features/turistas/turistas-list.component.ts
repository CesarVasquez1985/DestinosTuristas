import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TuristasService } from '../../services/turistas.service';
import { Turista } from '../../models/turista';

@Component({
  standalone: true,
  selector: 'app-turistas-list',
  imports: [CommonModule, RouterModule],
  template: `
  <div class="d-flex justify-content-between align-items-center mb-3">
    <h2>Turistas</h2>
    <a class="btn btn-primary" [routerLink]="['/turistas/nuevo']">Nuevo</a>
  </div>
  <div class="table-responsive">
    <table class="table table-striped">
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Email</th>
          <th>Teléfono</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        @for (t of turistas; track t.turistaId) {
          <tr>
            <td>{{ t.turistaId }}</td>
            <td><a [routerLink]="['/turistas', t.turistaId]">{{ t.nombre }}</a></td>
            <td>{{ t.apellido }}</td>
            <td>{{ t.email }}</td>
            <td>{{ t.telefono }}</td>
            <td>
              <a class="btn btn-sm btn-outline-secondary me-2" [routerLink]="['/turistas/editar', t.turistaId]">Editar</a>
              <button class="btn btn-sm btn-outline-danger" (click)="confirmDelete(t)">Eliminar</button>
            </td>
          </tr>
        }
      </tbody>
    </table>
  </div>
  `
})
export class TuristasListComponent {
  private api = inject(TuristasService);
  turistas: Turista[] = [];

  ngOnInit() {
    this.load();
  }
  load() {
    this.api.getAll().subscribe(data => this.turistas = data);
  }
  confirmDelete(t: Turista) {
    import('sweetalert2').then(({ default: Swal }) => {
      Swal.fire({
        title: `Eliminar ${t.nombre} ${t.apellido}?`,
        text: 'Esta acción no se puede deshacer',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar'
      }).then(res => {
        if (res.isConfirmed && t.turistaId) {
          this.api.delete(t.turistaId).subscribe({
            next: () => {
              Swal.fire('Eliminado', 'El turista fue eliminado', 'success');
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
