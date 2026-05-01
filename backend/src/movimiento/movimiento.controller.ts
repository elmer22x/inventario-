import { Controller, Get } from '@nestjs/common';
import { MovimientoService } from './movimiento.service';
import { Movimiento } from './entities/movimiento.entity';

@Controller('movimientos')
export class MovimientoController {
  constructor(private readonly movimientoService: MovimientoService) {}

  @Get()
  findAll(): Promise<Movimiento[]> {
    return this.movimientoService.findAll();
  }
}