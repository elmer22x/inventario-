import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movimiento } from './entities/movimiento.entity';

@Injectable()
export class MovimientoService {
  constructor(
    @InjectRepository(Movimiento)
    private movimientoRepository: Repository<Movimiento>,
  ) {}

  findAll(): Promise<Movimiento[]> {
    return this.movimientoRepository.find({ relations: ['producto', 'usuario'] });
  }

  create(data: Partial<Movimiento>): Promise<Movimiento> {
    const movimiento = this.movimientoRepository.create(data);
    return this.movimientoRepository.save(movimiento);
  }

  async registrarMovimiento(
    productoId: number,
    tipoMovimiento: string,
    motivo: string,
    cantidad: number,
    stockPrevio: number,
    stockNuevo: number,
    referenciaId: number,
    usuarioId: number,
  ): Promise<Movimiento> {
    return this.create({
      producto: { id: productoId } as any,
      tipoMovimiento,
      motivo,
      cantidad,
      stockPrevio,
      stockNuevo,
      referenciaId,
      usuario: { id: usuarioId } as any,
    });
  }
}