import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})

export class GeolocalizacionService {
  getCurrentPosition(): Observable<{latitud: number, longitud: number}> {
    return new Observable(observer => {
      if (!navigator.geolocation){
        observer.error ("La geolocalización no es compatible con este navegador");
      }
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          observer.next({ latitud: latitude, longitud: longitude });
          observer.complete();
        },
        (error) => {
          observer.error("Error al obtener la ubicación.");
        }
      );
    });
  }
}
