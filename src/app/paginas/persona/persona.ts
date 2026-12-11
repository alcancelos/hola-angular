import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Nombres } from '../../servicios/nombres';

@Component({
  imports: [RouterLink],
  selector: 'app-persona',
  styleUrl: './persona.scss',
  templateUrl: './persona.html',
})
export class Persona {
  private readonly router = inject(Router);
  nombres = inject(Nombres);

  nombre = input.required<string>();   // ← el :nombre de la URL
  posicion = computed(() => this.nombres.posicion(this.nombre()));

  quitar() {
    this.nombres.quitar(this.nombre());
    this.router.navigate(['/']);
  }
}