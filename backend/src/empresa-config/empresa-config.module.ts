import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmpresaConfig } from './entities/empresa-config.entity';
import { EmpresaConfigController } from './empresa-config.controller';
import { EmpresaConfigService } from './empresa-config.service';

@Module({
  imports: [TypeOrmModule.forFeature([EmpresaConfig])],
  controllers: [EmpresaConfigController],
  providers: [EmpresaConfigService],
})
export class EmpresaConfigModule {}