import { Injectable } from '@angular/core';
import { LoginService } from './login-service';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class LoginGuardianService implements CanActivate {
   constructor(private loginService: LoginService, private router: Router) {}
 
  // Verifica si el usuario está autenticado antes de activar la ruta
   canActivate(): boolean {
     if (this.loginService.isAutenticado()) {
       return true; // Permitir el acceso si está autenticado
     } else {
       this.router.navigate(['login']); // Redirigir al login si no está autenticado
             return false;
     }
   }
}