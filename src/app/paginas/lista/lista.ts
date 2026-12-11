import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Saludo } from '../../saludo/saludo';
import { Nombres } from '../../servicios/nombres';

@Component({
  imports: [Saludo, DatePipe, UpperCasePipe],
  selector: 'app-lista',
  styleUrl: './lista.scss',
  templateUrl: './lista.html',
})
export class Lista {
  nombres = inject(Nombres);

  hoy = new Date();
  ultimo = signal('nadie');
  filtro = signal('');

  filtrados = computed(() => {
    const texto = this.filtro().toLowerCase();
    return this.nombres.todos().filter((n) => n.toLowerCase().includes(texto));
  });
}