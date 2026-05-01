import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';

@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(Producto)
    private productoRepository: Repository<Producto>,
  ) {}

  findAll(): Promise<Producto[]> {
    return this.productoRepository.find({ relations: ['categoria', 'proveedor'] });
  }

  async findOne(id: number): Promise<Producto> {
    const producto = await this.productoRepository.findOne({ where: { id }, relations: ['categoria', 'proveedor'] });
    if (!producto) throw new NotFoundException(`Producto con id ${id} no encontrado`);
    return producto;
  }

  create(data: Partial<Producto>): Promise<Producto> {
    const producto = this.productoRepository.create(data);
    return this.productoRepository.save(producto);
  }

  update(id: number, data: Partial<Producto>): Promise<Producto> {
    return this.productoRepository.save({ id, ...data });
  }

  remove(id: number): Promise<void> {
    return this.productoRepository.delete(id).then(() => undefined);
  }

  async actualizarStock(id: number, nuevaCantidad: number): Promise<Producto> {
    const producto = await this.findOne(id);
    producto.stockActual = nuevaCantidad;
    return this.productoRepository.save(producto);
  }
}