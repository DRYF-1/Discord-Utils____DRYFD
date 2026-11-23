import { Module } from '@nestjs/common';
import { SnowflakeController } from './snowflake.controller';

@Module({
  controllers: [SnowflakeController],
})
export class SnowflakeModule {}
