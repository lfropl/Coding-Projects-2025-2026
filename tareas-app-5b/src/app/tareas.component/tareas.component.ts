import { Component } from '@angular/core';
import { TareasService } from '../tareas.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tareas',
  imports: [FormsModule],
  templateUrl: './tareas.component.html',
  styleUrl: './tareas.component.css',
})
export class TareasComponent {
  tareas: any[] = [];
  nuevaTarea: any = {
    titulo: '',
    descripcion: '',
    estado: 'pendiente',
  };
  tareaEditando: any = null;

  constructor(private tareasService: TareasService) { }

  ngOnInit(): void{
    this.cargarTareas();
  }

  cargarTareas() {
  this.tareasService.obtenerTareas().subscribe((data) => {
    this.tareas = Object.keys(data || {}).map(key => ({
      id: key,
      ...data[key]
    }));
  })
}

  agregarTarea(){
    this.tareasService.agregarTarea(this.nuevaTarea)
    .subscribe(() => {
      this.cargarTareas();
      this.nuevaTarea = {
        titulo: '', 
        descripcion: '', 
        estado: 'pendiente'
      };
    });
  }

  editarTarea(tarea: any){
    this.tareaEditando = { ...tarea };
  }

  guardarEdicion(){
    if(this.tareaEditando){
      this.tareasService.editarTarea(this.tareaEditando.id, this.tareaEditando)
      .subscribe(() => {
        this.cargarTareas();
        this.tareaEditando = null;
      });
    }
  }

  cancelarEdicion(){
    this.tareaEditando = null;
  }

  eliminarTarea(id: string){
    if(confirm('¿Estás seguro de que quieres eliminar esta tarea?')){
      this.tareasService.eliminarTarea(id)
      .subscribe(() => {
        this.cargarTareas();
      });
    }
  }

  completarTarea(tarea: any){
    const tareaCompletada = { ...tarea, estado: 'completada' };
    this.tareasService.editarTarea(tarea.id, tareaCompletada)
    .subscribe(() => {
      this.tareasService.eliminarTarea(tarea.id)
      .subscribe(() => {
        this.cargarTareas();
      });
    });
  }

  actualizarTarea(tarea?: any){
    this.tareasService.actualizarTarea(this.tareaEditando.id, this.tareaEditando)
    .subscribe(() => {
      this.tareaEditando = null;
      this.cargarTareas();
    });
  }
}
