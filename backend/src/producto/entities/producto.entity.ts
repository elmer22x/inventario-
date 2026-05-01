import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';
import { Subcategoria } from '../../categoria/entities/subcategoria.entity';
import { Proveedor } from '../../proveedor/entities/proveedor.entity';
import { DetalleVenta } from '../../venta/entities/detalle-venta.entity';
import { DetalleCompra } from '../../compra/entities/detalle-compra.entity';
import { Movimiento } from '../../movimiento/entities/movimiento.entity';

@Entity('producto')
export class Producto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  codigo: string;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'precio_compra' })
  precioCompra: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'precio_venta' })
  precioVenta: number;

  @Column({ type: 'int', default: 0, name: 'stock_actual' })
  stockActual: number;

  @Column({ type: 'int', default: 0, name: 'stock_minimo' })
  stockMinimo: number;

  @ManyToOne(() => Categoria)
  @JoinColumn({ name: 'id_categoria' })
  categoria: Categoria;

  @ManyToOne(() => Subcategoria)
  @JoinColumn({ name: 'id_subcategoria' })
  subcategoria: Subcategoria;

  @ManyToOne(() => Proveedor)
  @JoinColumn({ name: 'id_proveedor' })
  proveedor: Proveedor;

  @OneToMany(() => DetalleVenta, (detalle) => detalle.producto)
  detalleVentas: DetalleVenta[];

  @OneToMany(() => DetalleCompra, (detalle) => detalle.producto)
  detalleCompras: DetalleCompra[];

  @OneToMany(() => Movimiento, (movimiento) => movimiento.producto)
  movimientos: Movimiento[];
}