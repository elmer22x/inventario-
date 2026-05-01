import { Controller, Get, Post, Body, Req, UseGuards } from '@nestjs/common';
import { VentaService } from './venta.service';
import { Venta } from './entities/venta.entity';

@Controller('ventas')
export class VentaController {
  constructor(private readonly ventaService: VentaService) {}

  @Get()
  findAll(): Promise<Venta[]> {
    return this.ventaService.findAll();
  }

  @Post()
  create(@Body() data: any, @Req() req: any): Promise<Venta> {
    const usuarioId = req.user?.id || 1; // Temporal, después vendrá del JWT
    return this.ventaService.createVenta(data, usuarioId);
  }
}