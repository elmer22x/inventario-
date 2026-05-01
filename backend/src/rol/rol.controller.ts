import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { RolService } from './rol.service';
import { Rol } from './entities/rol.entity';

@Controller('roles')
export class RolController {
  constructor(private readonly rolService: RolService) {}

  @Get()
  findAll(): Promise<Rol[]> {
    return this.rolService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Rol> {
    return this.rolService.findOne(+id);
  }

  @Post()
  create(@Body() data: Partial<Rol>): Promise<Rol> {
    return this.rolService.create(data);
  }
}