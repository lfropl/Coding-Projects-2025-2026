import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AlumnoService {
  constructor(){ }

obtenerAlumnos() {
  return [
    { id: 1, nombre: 'Juan', promedio: 9.5 },
    { id: 2, nombre: 'Ana', promedio: 8.7 },
    { id: 3, nombre: 'Luis', promedio: 7.9 },
    { id: 4, nombre: 'Maria', promedio: 9.0 },
    { id: 5, nombre: 'Miguel', promedio: 8.5 },
    { id: 6, nombre: 'Laura', promedio: 9.2 }
  ];
}


}
