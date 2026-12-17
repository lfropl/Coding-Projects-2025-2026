import { Component } from '@angular/core';

@Component({
  selector: 'app-componente-for',
  imports: [],
  templateUrl: './componente-for.html',
  styleUrl: './componente-for.css',
})
export class ComponenteFor {
  tareas: string[] = [
    'Aprender Angular', 
    'Desarrollar una APP', 
    'Aprender TypeScript',
  ];
  productos: { id: number, nombre: string, precio: number }[] = [];

agregarProducto(nuevoProducto: string, nuevoPrecio: string): void {
  if (nuevoProducto && nuevoPrecio) {
    this.productos.push({
      id: this.productos.length + 1,
      nombre: nuevoProducto,
      precio: parseFloat(nuevoPrecio)
    });
  }
}

  eliminarProducto(index: number): void {
    this.productos.splice(index, 1);
    this.productos.forEach((p, i) => p.id = i + 1);
  }
}