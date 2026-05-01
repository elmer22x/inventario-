import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Compra } from './entities/compra.entity';
import { DetalleCompra } from './entities/detalle-compra.entity';
import { CompraController } from './compra.controller';
import { CompraService } from './compra.service';
import { ProductoModule } from '../producto/producto.module';
import { MovimientoModule } from '../movimiento/movimiento.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Compra, DetalleCompra]),
    ProductoModule,   // ✅ Importante
    MovimientoModule, // ✅ Importante
  ],
  controllers: [CompraController],
  providers: [CompraService],
})
export class CompraModule {}