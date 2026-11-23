import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { HealthResponse } from '@discord-utils/shared';
import type { AppEnv } from '../../config/env.validation';

@Injectable()
export class HealthService {
  constructor(private readonly configService: ConfigService<AppEnv, true>) {}

  getHealth(): HealthResponse {
    return {
      status: 'ok',
      service: 'discord-utils-backend',
      version: '0.1.0',
      environment: this.configService.get('NODE_ENV', { infer: true }),
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
    };
  }
}
