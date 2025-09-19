import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DestinosService } from '../../services/destinos.service';
import { Destino } from '../../models/destino';

@Component({
  standalone: true,
  selector: 'app-destino-form',
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
  <h2>{{ isEdit ? 'Editar' : 'Nuevo' }} Destino</h2>
  <form (ngSubmit)="save()" #f="ngForm" class="mt-3">
    <div class="row g-3">
      <div class="col-md-6">
        <label class="form-label">Nombre</label>
        <input class="form-control" name="nombre" [(ngModel)]="model.nombre" required />
      </div>
      <div class="col-md-6">
        <label class="form-label">País</label>
        <input class="form-control" name="pais" [(ngModel)]="model.pais" required />
      </div>
      <div class="col-12">
        <label class="form-label">Descripción</label>
        <textarea class="form-control" name="descripcion" [(ngModel)]="model.descripcion" rows="3"></textarea>
      </div>
      <div class="col-md-4">
        <label class="form-label">Costo</label>
        <input class="form-control" type="number" min="0" step="0.01" name="costo" [(ngModel)]="model.costo" required />
      </div>
    </div>
    <div class="mt-3 d-flex gap-2">
      <button class="btn btn-primary" [disabled]="f.invalid">Guardar</button>
      <a class="btn btn-secondary" [routerLink]="['/destinos']">Cancelar</a>
    </div>
  </form>
  `
})
export class DestinoFormComponent {
  private api = inject(DestinosService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  model: Destino = { nombre: '', pais: '', descripcion: '', costo: 0 };
  isEdit = false;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.api.getById(+id).subscribe(d => this.model = d);
    }
  }

  save() {
    const payload = { nombre: this.model.nombre, pais: this.model.pais, descripcion: this.model.descripcion, costo: this.model.costo };
    const obs = (this.isEdit && this.model.destinoId)
      ? this.api.update(this.model.destinoId, payload)
      : this.api.create(payload);

    import('sweetalert2').then(({ default: Swal }) => {
      (obs as any).subscribe({
        next: (_val: any) => {
          Swal.fire('Éxito', 'Guardado correctamente', 'success');
          this.router.navigate(['/destinos']);
        },
        error: (err: any) => {
          const msg = this.extractValidation(err);
          Swal.fire('Error', msg, 'error');
        }
      });
    });
  }

  private extractValidation(err: any): string {
    const problem = err?.error;
    if (problem?.errors) {
      const parts: string[] = [];
      for (const key of Object.keys(problem.errors)) {
        parts.push(`${key}: ${problem.errors[key].join(', ')}`);
      }
      return parts.join(' | ');
    }
    return problem?.title || 'Ocurrió un error';
  }
}
