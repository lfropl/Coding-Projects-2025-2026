import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Calculadora } from './calculadora/calculadora';
import { ComponenteFor } from './componente-for/componente-for';
import { AlumnoComponent } from './alumno-component/alumno-component';
import { Ubicacion } from './ubicacion/ubicacion';
import { RedSocialComponent } from './red-social/red-social';
import { NavegacionComponent } from './navegacion-component/navegacion-component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Calculadora, ComponenteFor, AlumnoComponent, Ubicacion, RedSocialComponent, NavegacionComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('calculadora-app');
}
