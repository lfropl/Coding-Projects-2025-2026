import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto, ProductosService } from '../productos.service';

@Component({
  selector: 'app-tabla-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tabla-productos.html',
  styleUrls: ['./tabla-productos.css'],
})
export class TablaProductos implements OnInit {
  productos: Producto[] = [];
  nuevoProducto: Producto = { descripcion: '', precio: 0 };
  productoEditando: Producto | null = null;
  editandoId = '';

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productosService.obtenerProductos().subscribe({
      next: (data) => {
        if (data) {
          this.productos = Object.keys(data).map((key) => ({
            id: key,
            ...data[key],
          }));
        } else {
          this.productos = [];
        }
      },
      error: (error) => {
        console.error('Error al cargar productos:', error);
        this.productos = [];
      },
    });
  }

  agregarProducto(): void {
    const descripcion = this.nuevoProducto.descripcion.trim();

    if (!descripcion || this.nuevoProducto.precio < 0) return;

    const producto: Producto = {
      descripcion,
      precio: this.nuevoProducto.precio,
    };

    this.productosService.agregarProducto(producto).subscribe({
      next: () => {
        this.cargarProductos();
        this.nuevoProducto = { descripcion: '', precio: 0 };
      },
      error: (error) => console.error('Error al agregar producto:', error),
    });
  }

  editarProducto(producto: Producto): void {
    this.productoEditando = { ...producto };
    this.editandoId = producto.id ?? '';
  }

  eliminarProducto(id: string): void {
    if (!id) return;

    this.productosService.eliminarProducto(id).subscribe({
      next: () => this.cargarProductos(),
      error: (error) => console.error('Error al eliminar producto:', error),
    });
  }

  actualizarProducto(): void {
    if (!this.productoEditando || !this.editandoId) return;

    const payload: Partial<Producto> = {
      descripcion: this.productoEditando.descripcion.trim(),
      precio: this.productoEditando.precio,
    };

    this.productosService.actualizarProducto(this.editandoId, payload).subscribe({
      next: () => {
        this.cargarProductos();
        this.cancelarEdicion();
      },
      error: (error) => console.error('Error al actualizar producto:', error),
    });
  }

  cancelarEdicion(): void {
    this.productoEditando = null;
    this.editandoId = '';
  }
}