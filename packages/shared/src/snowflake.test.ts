import { describe, expect, it } from 'vitest';
import { decodeSnowflake, DISCORD_EPOCH, SnowflakeIdSchema } from './snowflake';

describe('decodeSnowflake', () => {
  it('decodes the canonical Discord example snowflake accurately', () => {
    // Official Discord docs example snowflake: 175928847299117063
    const result = decodeSnowflake('175928847299117063');

    expect(result.id).toBe('175928847299117063');
    expect(result.timestampMs).toBe(1462015105796);
    expect(result.isoTimestamp).toBe('2016-04-30T11:18:25.796Z');
    expect(result.workerId).toBe(1);
    expect(result.processId).toBe(0);
    expect(result.increment).toBe(7);
    expect(result.binary).toHaveLength(64);
  });

  it('rejects non-numeric or malformed snowflake inputs', () => {
    expect(() => decodeSnowflake('not-a-snowflake')).toThrow();
    expect(() => decodeSnowflake('12345')).toThrow();
    expect(SnowflakeIdSchema.safeParse('99999999999999999999999').success).toBe(false);
  });

  it('exposes the Discord epoch constant', () => {
    expect(DISCORD_EPOCH).toBe(1420070400000n);
  });
});
