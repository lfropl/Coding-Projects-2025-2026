import { Routes } from '@angular/router';
import { RedSocialComponent } from './red-social/red-social';
import { Calculadora } from './calculadora/calculadora';
import { ComponenteFor } from './componente-for/componente-for';
import { AlumnoComponent } from './alumno-component/alumno-component';
import { Ubicacion } from './ubicacion/ubicacion';

export const routes: Routes = [
    {path: '', component: RedSocialComponent},
    {path: 'mostrar-red-social', component: RedSocialComponent},
    {path: 'calculadora', component: Calculadora},
    {path: 'componente-for', component: ComponenteFor},
    {path: 'alumno', component: AlumnoComponent},
    {path: 'ubicacion', component: Ubicacion}
];
