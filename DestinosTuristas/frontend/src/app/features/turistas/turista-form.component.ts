import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TuristasService } from '../../services/turistas.service';
import { Turista } from '../../models/turista';

@Component({
  standalone: true,
  selector: 'app-turista-form',
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
  <h2>{{ isEdit ? 'Editar' : 'Nuevo' }} Turista</h2>
  <form (ngSubmit)="save()" #f="ngForm" class="mt-3">
    <div class="row g-3">
      <div class="col-md-6">
        <label class="form-label">Nombre</label>
        <input class="form-control" name="nombre" [(ngModel)]="model.nombre" required />
      </div>
      <div class="col-md-6">
        <label class="form-label">Apellido</label>
        <input class="form-control" name="apellido" [(ngModel)]="model.apellido" required />
      </div>
      <div class="col-md-6">
        <label class="form-label">Email</label>
        <input class="form-control" type="email" name="email" [(ngModel)]="model.email" required />
      </div>
      <div class="col-md-6">
        <label class="form-label">Teléfono</label>
        <input class="form-control" name="telefono" [(ngModel)]="model.telefono" />
      </div>
    </div>
    <div class="mt-3 d-flex gap-2">
      <button class="btn btn-primary" [disabled]="f.invalid">Guardar</button>
      <a class="btn btn-secondary" [routerLink]="['/turistas']">Cancelar</a>
    </div>
  </form>
  `
})
export class TuristaFormComponent {
  private api = inject(TuristasService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  model: Turista = { nombre: '', apellido: '', email: '', telefono: '' };
  isEdit = false;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.api.getById(+id).subscribe(t => this.model = t);
    }
  }

  save() {
    const payload = { nombre: this.model.nombre, apellido: this.model.apellido, email: this.model.email, telefono: this.model.telefono };
    const obs = (this.isEdit && this.model.turistaId)
      ? this.api.update(this.model.turistaId, payload)
      : this.api.create(payload);

    import('sweetalert2').then(({ default: Swal }) => {
      (obs as any).subscribe({
        next: (_val: any) => {
          Swal.fire('Éxito', 'Guardado correctamente', 'success');
          this.router.navigate(['/turistas']);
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
