import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmpresaConfig } from './entities/empresa-config.entity';

@Injectable()
export class EmpresaConfigService {
  constructor(
    @InjectRepository(EmpresaConfig)
    private configRepository: Repository<EmpresaConfig>,
  ) {}

  async getConfig(): Promise<EmpresaConfig> {
    let config = await this.configRepository.findOne({ where: { id: 1 } });
    if (!config) {
      config = this.configRepository.create({});
      config = await this.configRepository.save(config);
    }
    return config;
  }

  async updateConfig(data: Partial<EmpresaConfig>): Promise<EmpresaConfig> {
    await this.configRepository.update(1, data);
    return this.getConfig();
  }
}