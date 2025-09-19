import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { DestinosService } from '../../services/destinos.service';
import { Destino } from '../../models/destino';

@Component({
  standalone: true,
  selector: 'app-destino-detail',
  imports: [CommonModule, RouterModule],
  template: `
  <a class="btn btn-link" [routerLink]="['/destinos']">← Volver</a>
  <h2 class="mt-2">{{ destino?.nombre }}</h2>
  <div class="row mt-3" *ngIf="destino as d">
    <div class="col-md-8">
      <p><strong>País:</strong> {{ d.pais }}</p>
      <p><strong>Descripción:</strong> {{ d.descripcion }}</p>
    </div>
    <div class="col-md-4">
      <div class="card">
        <div class="card-body">
          <div class="fs-4">{{ d.costo | currency:'USD':'symbol' }}</div>
        </div>
      </div>
    </div>
  </div>
  `
})
export class DestinoDetailComponent {
  private api = inject(DestinosService);
  private route = inject(ActivatedRoute);
  destino?: Destino;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.api.getById(id).subscribe(d => this.destino = d);
    }
  }
}
