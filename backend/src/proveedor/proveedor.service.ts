import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Proveedor } from './entities/proveedor.entity';

@Injectable()
export class ProveedorService {
  constructor(
    @InjectRepository(Proveedor)
    private proveedorRepository: Repository<Proveedor>,
  ) {}

  findAll(): Promise<Proveedor[]> {
    return this.proveedorRepository.find();
  }

  async findOne(id: number): Promise<Proveedor> {
    const proveedor = await this.proveedorRepository.findOne({ where: { id } });
    if (!proveedor) throw new NotFoundException(`Proveedor con id ${id} no encontrado`);
    return proveedor;
  }

  create(data: Partial<Proveedor>): Promise<Proveedor> {
    const proveedor = this.proveedorRepository.create(data);
    return this.proveedorRepository.save(proveedor);
  }

  update(id: number, data: Partial<Proveedor>): Promise<Proveedor> {
    return this.proveedorRepository.save({ id, ...data });
  }

  remove(id: number): Promise<void> {
    return this.proveedorRepository.delete(id).then(() => undefined);
  }
}