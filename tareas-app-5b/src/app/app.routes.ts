import { Routes } from '@angular/router';
import { LoginComponent } from './login-component/login-component';
import { TareasComponent } from './tareas.component/tareas.component';
import { LoginGuardianService } from './login-guardian-service';

export const routes: Routes = [
    {path: '', component: LoginComponent},
    {path: 'login', component: LoginComponent},
    {path: 'tareas', component: TareasComponent, canActivate: [LoginGuardianService]},
];
