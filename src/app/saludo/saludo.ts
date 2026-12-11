import { Component, computed, inject, input, output } from '@angular/core';
import { Nombres } from '../servicios/nombres';
import { RouterLink } from '@angular/router'


@Component({
  imports: [RouterLink],
  selector: 'app-saludo',
  templateUrl: './saludo.html',
  styleUrl: './saludo.scss',
})
export class Saludo {
  nombres = inject(Nombres);

  nombre = input('mundo');
  respondido = output<string>();

  posicion = computed(() => this.nombres.posicion(this.nombre()));

  responder() {
    this.respondido.emit(this.nombre());
  }
}