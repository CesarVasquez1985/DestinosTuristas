import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { TuristasService } from '../../services/turistas.service';
import { Turista } from '../../models/turista';

@Component({
  standalone: true,
  selector: 'app-turista-detail',
  imports: [CommonModule, RouterModule],
  template: `
  <a class="btn btn-link" [routerLink]="['/turistas']">← Volver</a>
  <h2 class="mt-2">{{ turista?.nombre }} {{ turista?.apellido }}</h2>
  <div class="row mt-3" *ngIf="turista as t">
    <div class="col-md-8">
      <p><strong>Email:</strong> {{ t.email }}</p>
      <p><strong>Teléfono:</strong> {{ t.telefono }}</p>
    </div>
  </div>
  `
})
export class TuristaDetailComponent {
  private api = inject(TuristasService);
  private route = inject(ActivatedRoute);
  turista?: Turista;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.api.getById(id).subscribe(t => this.turista = t);
    }
  }
}
