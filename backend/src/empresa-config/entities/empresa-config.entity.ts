import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('empresa_config')
export class EmpresaConfig {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200, nullable: true, name: 'nombre_empresa' })
  nombreEmpresa: string;

  @Column({ type: 'text', nullable: true, name: 'logo_url' })
  logoUrl: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono: string;

  @Column({ type: 'text', nullable: true })
  direccion: string;
}