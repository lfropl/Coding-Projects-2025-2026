import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { FirebaseService } from './firebase-service';
import { signInWithEmailAndPassword, AuthErrorCodes } from 'firebase/auth';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  isAutenticado(): boolean {
    return this.firebaseService.auth.currentUser !== null;
  }
  token: string | null = null; // Almacena el token de autenticación del usuario
  
  // Subject para propagar errores de autenticación al componente
  private authErrorSubject = new Subject<string>();
  authError$ = this.authErrorSubject.asObservable();
  
  constructor(
    private router: Router,
    private firebaseService: FirebaseService
  ) { }
 
  // Método para iniciar sesión
  login(email: string, password: string) {
    const auth = this.firebaseService.auth;
 
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        auth.currentUser?.getIdToken().then((token) => {
          this.token = token; // Almacena el token obtenido de Firebase
          this.router.navigate(['/tareas']); // Redirige a la página principal tras el login
        });
      })
      .catch((error: { code?: string }) => {
        console.error('Error al iniciar sesión:', error);
        
        // Traducir el código de error de Firebase a un mensaje amigable
        let mensajeError = 'Error al iniciar sesión. Intenta de nuevo.';
        
        if (error.code) {
          switch (error.code) {
            case 'auth/user-not-found':
              mensajeError = 'Usuario no encontrado. Verifica tu correo o regístrate.';
              break;
            case 'auth/wrong-password':
              mensajeError = 'Contraseña incorrecta. Intenta de nuevo.';
              break;
            case 'auth/invalid-credential':
              mensajeError = 'Credenciales inválidas. El usuario no existe o la contraseña es incorrecta.';
              break;
            case 'auth/invalid-email':
              mensajeError = 'El formato del correo electrónico no es válido.';
              break;
            case 'auth/too-many-requests':
              mensajeError = 'Demasiados intentos fallidos. Espera un momento e intenta de nuevo.';
              break;
            case 'auth/network-request-failed':
              mensajeError = 'Error de conexión. Verifica tu conexión a internet.';
              break;
            default:
              mensajeError = `Error: ${error.code}`;
          }
        }
        
        // Propagar el error al componente para mostrarlo al usuario
        this.authErrorSubject.next(mensajeError);
      });
  }
  
  getIdToken() {
    return this.token;
  }
}

