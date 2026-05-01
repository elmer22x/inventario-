import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { Producto } from './entities/producto.entity';

@Controller('productos')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  @Get()
  findAll(): Promise<Producto[]> {
    return this.productoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Producto> {
    return this.productoService.findOne(+id);
  }

  @Post()
  create(@Body() data: Partial<Producto>): Promise<Producto> {
    return this.productoService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Producto>): Promise<Producto> {
    return this.productoService.update(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.productoService.remove(+id);
  }
}