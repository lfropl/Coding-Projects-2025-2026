import { Component, inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeolocalizacionService } from '../geolocalizacion-service';
import * as L from 'leaflet';

const iconDefault = L.icon({
  iconRetinaUrl: 'assets/marker-icon-2x.png',
  iconUrl: 'assets/marker-icon.png',
  shadowUrl: 'assets/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = iconDefault;

@Component({
  selector: 'app-ubicacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ubicacion.html',
  styleUrl: './ubicacion.css',
})
export class Ubicacion implements OnDestroy {
  private geoService = inject(GeolocalizacionService);

  latitud: number | undefined;
  longitud: number | undefined;
  error?: string;
  mostrarMapa = false;

  private mapa?: L.Map;
  private marcador?: L.Marker;

  obtenerUbicacion() {
    this.error = undefined;
    this.geoService.getCurrentPosition().subscribe({
      next: (pos) => {
        this.latitud = pos.latitud;
        this.longitud = pos.longitud;
        this.mostrarMapa = true;
        setTimeout(() => this.iniciarMapa(pos.latitud, pos.longitud), 0);
      },
      error: (err) => {
        this.error = err;
      }
    });
  }

  private iniciarMapa(lat: number, lng: number) {
    if (this.mapa) {
      this.mapa.setView([lat, lng], 15);
      this.marcador?.setLatLng([lat, lng]);
      return;
    }

    this.mapa = L.map('mapa').setView([lat, lng], 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.mapa);

    this.marcador = L.marker([lat, lng])
      .addTo(this.mapa)
      .bindPopup('Estás aquí')
      .openPopup();
  }

  ngOnDestroy() {
    this.mapa?.remove();
  }
}