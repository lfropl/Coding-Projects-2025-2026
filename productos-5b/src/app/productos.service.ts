import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Producto {
  id?: string;
  descripcion: string;
  precio: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  private url = 'https://productos-5b-58254-default-rtdb.firebaseio.com';

  constructor(private http: HttpClient) {}

  obtenerProductos(): Observable<Record<string, Producto> | null> {
    return this.http.get<Record<string, Producto> | null>(`${this.url}/.json`);
  }

  agregarProducto(producto: Producto): Observable<{ name: string }> {
    return this.http.post<{ name: string }>(`${this.url}/.json`, producto);
  }

  eliminarProducto(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}/.json`);
  }

  actualizarProducto(id: string, producto: Partial<Producto>): Observable<Producto> {
    return this.http.patch<Producto>(`${this.url}/${id}/.json`, producto);
  }
}