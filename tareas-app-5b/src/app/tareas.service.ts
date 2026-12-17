import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginService } from './login-service';

@Injectable({
  providedIn: 'root',
})
export class TareasService {
  private url = "https://control-tareas-5b-1868c-default-rtdb.firebaseio.com/";
  
  constructor(
    private http: HttpClient, 
    private loginService: LoginService

  ){}

  obtenerTareas(): Observable<any>{
    const token = this.loginService.getIdToken();
    return this.http.get(`${this.url}/.json?auth=${token}`);
  }

  agregarTarea(tarea: any){
    const token = this.loginService.getIdToken();
    return this.http.post(`${this.url}/.json?auth=${token}`, tarea);
  }

  editarTarea(id: string, tarea: any){
    const token = this.loginService.getIdToken();
    return this.http.put(`${this.url}/${id}/.json?auth=${token}`, tarea);
  }

  eliminarTarea(id: string){
    const token = this.loginService.getIdToken();
    return this.http.delete(`${this.url}/${id}/.json?auth=${token}`);
  }

  actualizarTarea(id: string, tarea: any){
    const token = this.loginService.getIdToken();
    return this.http.patch(`${this.url}/${id}/.json?auth=${token}`, tarea);
  }

  login(email: string, password: string): Observable<any>{
    return this.http.get(`${this.url}/usuarios.json?`);
  }
}
