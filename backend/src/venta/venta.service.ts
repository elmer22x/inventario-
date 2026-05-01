import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Venta } from './entities/venta.entity';
import { DetalleVenta } from './entities/detalle-venta.entity';
import { ProductoService } from '../producto/producto.service';
import { MovimientoService } from '../movimiento/movimiento.service';

@Injectable()
export class VentaService {
  constructor(
    @InjectRepository(Venta)
    private ventaRepository: Repository<Venta>,
    @InjectRepository(DetalleVenta)
    private detalleRepository: Repository<DetalleVenta>,
    private productoService: ProductoService,
    private movimientoService: MovimientoService,
    private dataSource: DataSource,
  ) {}

  async findAll(): Promise<Venta[]> {
    return this.ventaRepository.find({ relations: ['cliente', 'usuario', 'detalleVentas', 'detalleVentas.producto'] });
  }

  async createVenta(data: any, usuarioId: number): Promise<Venta> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      let total = 0;
      const detalles: any[] = [];

      for (const item of data.detalleVentas) {
        const producto = await this.productoService.findOne(item.id_producto);
        
        if (producto.stockActual < item.cantidad) {
          throw new Error(`Stock insuficiente para ${producto.nombre}`);
        }

        const stockPrevio = producto.stockActual;
        const stockNuevo = stockPrevio - item.cantidad;
        
        await this.productoService.actualizarStock(producto.id, stockNuevo);
        
        await this.movimientoService.registrarMovimiento(
          producto.id,
          'salida',
          'venta',
          item.cantidad,
          stockPrevio,
          stockNuevo,
          0,
          usuarioId,
        );

        const subtotal = item.cantidad * producto.precioVenta;
        total += subtotal;
        
        detalles.push({
          producto: { id: producto.id },
          cantidad: item.cantidad,
          precioVenta: producto.precioVenta,
        });
      }

      const venta = this.ventaRepository.create({
        cliente: { id: data.id_cliente },
        usuario: { id: usuarioId },
        total,
        detalleVentas: detalles,
      });

      const ventaGuardada = await queryRunner.manager.save(venta);
      
      await queryRunner.commitTransaction();
      return ventaGuardada;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}