import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { Cliente } from './entities/cliente.entity';

@Controller('clientes')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  @Get()
  findAll(): Promise<Cliente[]> {
    return this.clienteService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Cliente> {
    return this.clienteService.findOne(+id);
  }

  @Post()
  create(@Body() data: Partial<Cliente>): Promise<Cliente> {
    return this.clienteService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Cliente>): Promise<Cliente> {
    return this.clienteService.update(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.clienteService.remove(+id);
  }
}