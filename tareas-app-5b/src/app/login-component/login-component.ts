import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { LoginService } from '../login-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-login-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent implements OnDestroy {
  errorMessage: string = '';
  private errorSubscription: Subscription | null = null;
  
  constructor(private loginService: LoginService) {
    // Suscribirse a los errores de autenticación
    this.errorSubscription = this.loginService.authError$.subscribe((error) => {
      this.errorMessage = error;
    });
  }
  
  login(form: NgForm){
    this.errorMessage = ''; // Limpiar errores anteriores
    const email = form.value.email;
    const password = form.value.password;
    this.loginService.login(email, password);
  }
  
  ngOnDestroy(): void {
    // Limpiar suscripción al destruir el componente
    if (this.errorSubscription) {
      this.errorSubscription.unsubscribe();
    }
  }
}
