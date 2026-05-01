import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RolModule } from './rol/rol.module';
import { UsuarioModule } from './usuario/usuario.module';
import { EmpresaConfigModule } from './empresa-config/empresa-config.module';
import { CategoriaModule } from './categoria/categoria.module';
import { ProveedorModule } from './proveedor/proveedor.module';
import { ClienteModule } from './cliente/cliente.module';
import { ProductoModule } from './producto/producto.module';
import { VentaModule } from './venta/venta.module';
import { CompraModule } from './compra/compra.module';
import { MovimientoModule } from './movimiento/movimiento.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USER'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true,
        logging: true,
      }),
    }),
    RolModule,
    UsuarioModule,
    EmpresaConfigModule,
    CategoriaModule,
    ProveedorModule,
    ClienteModule,
    ProductoModule,
    VentaModule,
    CompraModule,
    MovimientoModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}