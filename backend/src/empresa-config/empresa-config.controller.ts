import { Controller, Get, Put, Body } from '@nestjs/common';
import { EmpresaConfigService } from './empresa-config.service';
import { EmpresaConfig } from './entities/empresa-config.entity';

@Controller('config')
export class EmpresaConfigController {
  constructor(private readonly configService: EmpresaConfigService) {}

  @Get()
  getConfig(): Promise<EmpresaConfig> {
    return this.configService.getConfig();
  }

  @Put()
  updateConfig(@Body() data: Partial<EmpresaConfig>): Promise<EmpresaConfig> {
    return this.configService.updateConfig(data);
  }
}