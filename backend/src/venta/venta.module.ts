import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Venta } from './entities/venta.entity';
import { DetalleVenta } from './entities/detalle-venta.entity';
import { VentaController } from './venta.controller';
import { VentaService } from './venta.service';
import { ProductoModule } from '../producto/producto.module';
import { MovimientoModule } from '../movimiento/movimiento.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Venta, DetalleVenta]),
    ProductoModule,   // ✅ Importante: trae ProductoService
    MovimientoModule, // ✅ Importante: trae MovimientoService
  ],
  controllers: [VentaController],
  providers: [VentaService],
})
export class VentaModule {}