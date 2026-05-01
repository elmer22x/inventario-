import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Venta {
  id: number;
  fecha: Date;
  total: number;
  cliente?: any;
  usuario?: any;
  detalleVentas?: any[];
}

@Injectable({
  providedIn: 'root'
})
export class VentaService {
  private apiUrl = `${environment.apiUrl}/ventas`;

  constructor(private http: HttpClient) { }

  getVentas(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.apiUrl);
  }

  createVenta(venta: any): Observable<Venta> {
    return this.http.post<Venta>(this.apiUrl, venta);
  }
}