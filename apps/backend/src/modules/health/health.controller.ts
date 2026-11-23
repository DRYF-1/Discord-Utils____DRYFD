import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { HealthResponse } from '@discord-utils/shared';
import { HealthService } from './health.service';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({ summary: 'Check API liveness and runtime metadata' })
  @ApiOkResponse({ description: 'Service is healthy and accepting requests' })
  getHealth(): HealthResponse {
    return this.healthService.getHealth();
  }
}
