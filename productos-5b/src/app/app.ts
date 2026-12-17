import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TablaProductos } from './tabla-productos/tabla-productos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TablaProductos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('productos-5b');
}
