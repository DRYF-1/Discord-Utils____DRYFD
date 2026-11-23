import { BadRequestException, Controller, Get, Param } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { decodeSnowflake, SnowflakeIdSchema, type DecodedSnowflake } from '@discord-utils/shared';

@ApiTags('Utilities')
@Controller('snowflake')
export class SnowflakeController {
  @Get(':id')
  @ApiOperation({
    summary: 'Decode a Discord Snowflake ID',
    description:
      'Educational utility that extracts the creation timestamp, worker ID, process ID, and increment from a 64-bit Discord Snowflake ID.',
  })
  @ApiParam({
    name: 'id',
    example: '175928847299117063',
    description: 'Unsigned 64-bit Discord Snowflake ID (17-20 digits)',
  })
  @ApiOkResponse({ description: 'Decoded Snowflake fields' })
  @ApiBadRequestResponse({ description: 'Invalid Discord Snowflake ID format' })
  decode(@Param('id') id: string): DecodedSnowflake {
    const parsed = SnowflakeIdSchema.safeParse(id);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues[0]?.message ?? 'Invalid snowflake ID');
    }

    return decodeSnowflake(parsed.data);
  }
}
