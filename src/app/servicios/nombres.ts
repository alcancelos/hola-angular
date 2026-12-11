import { Service, computed, effect, signal } from '@angular/core';

const CLAVE = 'hola-angular:nombres';

@Service()
export class Nombres {
  // Privado: solo el servicio puede modificar la lista
  private readonly lista = signal<string[]>(leerNombres());

  // Público y de solo lectura: el resto de la app puede leerla, pero no cambiarla
  readonly todos = this.lista.asReadonly();
  readonly total = computed(() => this.lista().length);

  constructor() {
    effect(() => localStorage.setItem(CLAVE, JSON.stringify(this.lista())));
  }

  agregar(nombre: string) {
    const limpio = nombre.trim();
    if (limpio && !this.lista().includes(limpio)) {
      this.lista.update((lista) => [...lista, limpio]);
    }
  }

  quitar(nombre: string) {
    this.lista.update((lista) => lista.filter((n) => n !== nombre));
  }

  /** Posición (empezando en 1) de un nombre en la lista; 0 si no está. */
  posicion(nombre: string) {
    return this.lista().indexOf(nombre) + 1;
  }
}

function leerNombres(): string[] {
  const guardado = localStorage.getItem(CLAVE);
  return guardado ? JSON.parse(guardado) : ['Ana', 'Luis', 'Eva'];
}