import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ProveedorService } from './proveedor.service';
import { Proveedor } from './entities/proveedor.entity';

@Controller('proveedores')
export class ProveedorController {
  constructor(private readonly proveedorService: ProveedorService) {}

  @Get()
  findAll(): Promise<Proveedor[]> {
    return this.proveedorService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Proveedor> {
    return this.proveedorService.findOne(+id);
  }

  @Post()
  create(@Body() data: Partial<Proveedor>): Promise<Proveedor> {
    return this.proveedorService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Proveedor>): Promise<Proveedor> {
    return this.proveedorService.update(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.proveedorService.remove(+id);
  }
}