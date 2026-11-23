import { z } from 'zod';

/**
 * Discord epoch: 2015-01-01T00:00:00.000Z in milliseconds.
 * Used as the baseline offset for all Discord Snowflake IDs.
 */
export const DISCORD_EPOCH = 1420070400000n;

/**
 * Validates a Discord Snowflake ID string (unsigned 64-bit integer, 17-20 digits).
 */
export const SnowflakeIdSchema = z
  .string()
  .trim()
  .regex(/^\d{17,20}$/, 'Snowflake must be a numeric string between 17 and 20 digits')
  .refine(
    (value) => {
      try {
        const parsed = BigInt(value);
        return parsed >= 0n && parsed <= (1n << 64n) - 1n;
      } catch {
        return false;
      }
    },
    { message: 'Snowflake must fit within an unsigned 64-bit integer' },
  );

export interface DecodedSnowflake {
  /** Original normalized snowflake ID string. */
  id: string;
  /** Unix timestamp in milliseconds since 1970-01-01T00:00:00.000Z. */
  timestampMs: number;
  /** ISO-8601 UTC timestamp derived from the snowflake. */
  isoTimestamp: string;
  /** Internal Discord worker ID (bits 17..21). */
  workerId: number;
  /** Internal Discord process ID (bits 12..16). */
  processId: number;
  /** Per-process increment sequence (bits 0..11). */
  increment: number;
  /** 64-bit zero-padded binary representation for educational inspection. */
  binary: string;
}

/**
 * Decodes a Discord Snowflake ID into its constituent bitfields.
 * Pure function safe for both browser (Next.js) and server (NestJS) runtimes.
 */
export function decodeSnowflake(rawId: string): DecodedSnowflake {
  const id = SnowflakeIdSchema.parse(rawId);
  const snowflake = BigInt(id);

  const timestampMs = Number((snowflake >> 22n) + DISCORD_EPOCH);
  const workerId = Number((snowflake & 0x3e0000n) >> 17n);
  const processId = Number((snowflake & 0x1f000n) >> 12n);
  const increment = Number(snowflake & 0xfffn);

  return {
    id,
    timestampMs,
    isoTimestamp: new Date(timestampMs).toISOString(),
    workerId,
    processId,
    increment,
    binary: snowflake.toString(2).padStart(64, '0'),
  };
}
