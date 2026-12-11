import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormField, FormRoot, email, form, minLength, required, validate } from '@angular/forms/signals';

interface Mensaje {
  nombre: string;
  email: string;
  motivo: string;
  texto: string;
  acepto: boolean;
}

const VACIO: Mensaje = { nombre: '', email: '', motivo: 'duda', texto: '', acepto: false };

@Component({
  imports: [FormField, FormRoot, JsonPipe],
  selector: 'app-contacto',
  styleUrl: './contacto.scss',
  templateUrl: './contacto.html',
})
export class Contacto {
  mensaje = signal<Mensaje>({ ...VACIO });
  enviado = signal<Mensaje | null>(null);

  formulario = form(
    this.mensaje,
    // 1. Las reglas de validación
    (m) => {
      required(m.nombre, { message: 'Escribe tu nombre' });
      validate(m.nombre, ({ value }) =>
        /\d/.test(value()) ? { kind: 'numeros', message: 'El nombre no puede llevar números' } : undefined,
      );
      required(m.email, { message: 'Escribe tu email' });
      email(m.email, { message: 'Ese email no es válido' });
      required(m.texto, { message: 'Escribe tu mensaje' });
      minLength(m.texto, 10, { message: 'Escribe al menos 10 caracteres' });
      required(m.acepto, { message: 'Tienes que aceptar las condiciones' });
    },
    // 2. Qué hacer al enviar
    {
      submission: {
        action: async () => {
          this.enviado.set(this.mensaje());
          this.formulario().reset({ ...VACIO });
          return undefined;
        },
      },
    },
  );
}