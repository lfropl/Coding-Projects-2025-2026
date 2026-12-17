import { Component } from '@angular/core';
import { AlumnoService } from '../alumno-service';

@Component({
  selector: 'app-alumno-component',
  imports: [],
  templateUrl: './alumno-component.html',
  styleUrl: './alumno-component.css',
})
export class AlumnoComponent {
  alumnos: any[] = [];
  constructor(private alumnoService: AlumnoService) {}

  ngOnInit(): void {
    this.alumnos = this.alumnoService.obtenerAlumnos();
  }
}
