import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Producto } from '../../producto/entities/producto.entity';
import { Usuario } from '../../usuario/entities/usuario.entity';

@Entity('movimiento')
export class Movimiento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha: Date;

  @Column({ type: 'varchar', length: 20, name: 'tipo_movimiento' })
  tipoMovimiento: string; // 'entrada' o 'salida'

  @Column({ type: 'varchar', length: 50 })
  motivo: string; // 'compra', 'venta', 'devolucion', 'ajuste'

  @Column({ type: 'int' })
  cantidad: number;

  @Column({ type: 'int', name: 'stock_previo' })
  stockPrevio: number;

  @Column({ type: 'int', name: 'stock_nuevo' })
  stockNuevo: number;

  @Column({ type: 'int', name: 'referencia_id', nullable: true })
  referenciaId: number;

  @ManyToOne(() => Producto)
  @JoinColumn({ name: 'id_producto' })
  producto: Producto;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;
}