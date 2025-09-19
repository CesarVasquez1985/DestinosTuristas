export interface Reserva {
  reservaId?: number;
  destinoId: number;
  turistaId: number;
  fechaInicio: string; // ISO date
  fechaFin: string;    // ISO date
  total?: number;
}
