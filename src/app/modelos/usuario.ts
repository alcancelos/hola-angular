/** Una persona de la API de pruebas JSONPlaceholder (solo los campos que usamos). */
export interface Usuario {
  id: number;
  name: string;
  email: string;
  address: { city: string };
}

export interface Publicacion {
  id: number;
  title: string;
}