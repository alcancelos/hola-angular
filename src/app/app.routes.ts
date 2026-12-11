import { Routes } from '@angular/router';
import { Lista } from './paginas/lista/lista';
import { Persona } from './paginas/persona/persona';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';
import { Contacto } from './paginas/contacto/contacto';

export const routes: Routes = [
  { path: '', component: Lista, title: 'Saludos' },
  { path: 'persona/:nombre', component: Persona, title: 'Persona' },
  {
    path: 'acerca',
    loadComponent: () => import('./paginas/acerca/acerca').then((m) => m.Acerca),
    title: 'Acerca de',
  },
  { path: 'inicio', redirectTo: '' },
  { path: 'contacto', component: Contacto, title: 'Contacto' },
  {
  path: 'ejemplos',
  loadComponent: () => import('./paginas/ejemplos/ejemplos').then((m) => m.Ejemplos),
  title: 'Personas de ejemplo',
},
  { path: '**', component: NoEncontrada, title: 'Página no encontrada' },
];