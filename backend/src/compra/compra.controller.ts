import { Controller, Get, Post, Body, Req } from '@nestjs/common';
import { CompraService } from './compra.service';
import { Compra } from './entities/compra.entity';

@Controller('compras')
export class CompraController {
  constructor(private readonly compraService: CompraService) {}

  @Get()
  findAll(): Promise<Compra[]> {
    return this.compraService.findAll();
  }

  @Post()
  create(@Body() data: any, @Req() req: any): Promise<Compra> {
    const usuarioId = req.user?.id || 1; // Temporal, después vendrá del JWT
    return this.compraService.createCompra(data, usuarioId);
  }
}