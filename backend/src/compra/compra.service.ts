import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Compra } from './entities/compra.entity';
import { DetalleCompra } from './entities/detalle-compra.entity';
import { ProductoService } from '../producto/producto.service';
import { MovimientoService } from '../movimiento/movimiento.service';

@Injectable()
export class CompraService {
  constructor(
    @InjectRepository(Compra)
    private compraRepository: Repository<Compra>,
    @InjectRepository(DetalleCompra)
    private detalleRepository: Repository<DetalleCompra>,
    private productoService: ProductoService,
    private movimientoService: MovimientoService,
    private dataSource: DataSource,
  ) {}

  async findAll(): Promise<Compra[]> {
    return this.compraRepository.find({ relations: ['proveedor', 'usuario', 'detalleCompras', 'detalleCompras.producto'] });
  }

  async createCompra(data: any, usuarioId: number): Promise<Compra> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      let total = 0;
      const detalles: any[] = [];

      for (const item of data.detalleCompras) {
        const producto = await this.productoService.findOne(item.id_producto);
        
        const stockPrevio = producto.stockActual;
        const stockNuevo = stockPrevio + item.cantidad;
        
        await this.productoService.actualizarStock(producto.id, stockNuevo);
        
        await this.movimientoService.registrarMovimiento(
          producto.id,
          'entrada',
          'compra',
          item.cantidad,
          stockPrevio,
          stockNuevo,
          0,
          usuarioId,
        );

        const subtotal = item.cantidad * item.precio_compra;
        total += subtotal;
        
        detalles.push({
          producto: { id: producto.id },
          cantidad: item.cantidad,
          precioCompra: item.precio_compra,
        });
      }

      const compra = this.compraRepository.create({
        proveedor: { id: data.id_proveedor },
        usuario: { id: usuarioId },
        total,
        detalleCompras: detalles,
      });

      const compraGuardada = await queryRunner.manager.save(compra);
      
      await queryRunner.commitTransaction();
      return compraGuardada;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}