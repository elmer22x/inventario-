import { Cliente } from './cliente.model';
import { Usuario } from './usuario.model';
import { Producto } from './producto.model';

export interface DetalleVenta {
  id: number;
  cantidad: number;
  precioVenta: number;
  producto: Producto;
}

export interface Venta {
  id: number;
  fecha: Date;
  total: number;
  cliente: Cliente;
  usuario: Usuario;
  detalleVentas: DetalleVenta[];
}