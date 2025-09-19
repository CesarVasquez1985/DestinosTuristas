import { Routes } from '@angular/router';
import { Component } from '@angular/core';

@Component({
	standalone: true,
	template: `<div class="p-4 bg-light rounded-3"><h1 class="display-6">Sistema de Gestión de Viajes</h1><p class="lead mb-0">Use el menú para gestionar destinos, turistas y reservas.</p></div>`
})
export class HomeComponent {}

export const routes: Routes = [
	{ path: '', component: HomeComponent },
	{ path: 'destinos', loadComponent: () => import('./features/destinos/destinos-list.component').then(m => m.DestinosListComponent) },
	{ path: 'destinos/nuevo', loadComponent: () => import('./features/destinos/destino-form.component').then(m => m.DestinoFormComponent) },
	{ path: 'destinos/editar/:id', loadComponent: () => import('./features/destinos/destino-form.component').then(m => m.DestinoFormComponent) },
	{ path: 'destinos/:id', loadComponent: () => import('./features/destinos/destino-detail.component').then(m => m.DestinoDetailComponent) },

	{ path: 'turistas', loadComponent: () => import('./features/turistas/turistas-list.component').then(m => m.TuristasListComponent) },
	{ path: 'turistas/nuevo', loadComponent: () => import('./features/turistas/turista-form.component').then(m => m.TuristaFormComponent) },
	{ path: 'turistas/editar/:id', loadComponent: () => import('./features/turistas/turista-form.component').then(m => m.TuristaFormComponent) },
	{ path: 'turistas/:id', loadComponent: () => import('./features/turistas/turista-detail.component').then(m => m.TuristaDetailComponent) },
		{ path: 'reservas', loadComponent: () => import('./features/reservas/reserva-form.component').then(m => m.ReservaFormComponent) },

	{ path: '**', redirectTo: '' }
];
