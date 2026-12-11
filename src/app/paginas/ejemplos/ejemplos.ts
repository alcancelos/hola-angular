import { Component, inject, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Nombres } from '../../servicios/nombres';
import { Publicacion, Usuario } from '../../modelos/usuario';

const API = 'https://jsonplaceholder.typicode.com';

@Component({
  imports: [],
  selector: 'app-ejemplos',
  styleUrl: './ejemplos.scss',
  templateUrl: './ejemplos.html',
})
export class Ejemplos {
  nombres = inject(Nombres);

  usuarios = httpResource<Usuario[]>(() => `${API}/users`, { defaultValue: [] });

  seleccionado = signal<Usuario | undefined>(undefined);
  publicaciones = httpResource<Publicacion[]>(() => {
    const usuario = this.seleccionado();
    return usuario ? `${API}/posts?userId=${usuario.id}` : undefined;
  });
}