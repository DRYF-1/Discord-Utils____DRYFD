import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { AppEnv } from '../../config/env.validation';

const ALGORITHM = 'aes-256-gcm';
const IV_BYTES = 12;
const PAYLOAD_VERSION = 'v1';

/**
 * Encrypts and decrypts OAuth access/refresh tokens at rest using AES-256-GCM.
 */
@Injectable()
export class TokenCryptoService {
  private readonly key: Buffer;

  constructor(configService: ConfigService<AppEnv, true>) {
    const rawKey =
      configService.get('OAUTH_TOKEN_ENCRYPTION_KEY', { infer: true }) ??
      configService.get('SESSION_SECRET', { infer: true });

    this.key = createHash('sha256').update(rawKey).digest();
  }

  encrypt(plaintext: string): string {
    const iv = randomBytes(IV_BYTES);
    const cipher = createCipheriv(ALGORITHM, this.key, iv);
    const ciphertext = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
    const authTag = cipher.getAuthTag();

    return [
      PAYLOAD_VERSION,
      iv.toString('base64url'),
      authTag.toString('base64url'),
      ciphertext.toString('base64url'),
    ].join(':');
  }

  decrypt(encoded: string): string {
    const parts = encoded.split(':');
    if (parts.length !== 4 || parts[0] !== PAYLOAD_VERSION) {
      throw new Error('Invalid encrypted token payload format');
    }

    const [, ivPart, tagPart, dataPart] = parts;
    if (!ivPart || !tagPart || !dataPart) {
      throw new Error('Incomplete encrypted token payload');
    }

    const iv = Buffer.from(ivPart, 'base64url');
    const authTag = Buffer.from(tagPart, 'base64url');
    const ciphertext = Buffer.from(dataPart, 'base64url');

    const decipher = createDecipheriv(ALGORITHM, this.key, iv);
    decipher.setAuthTag(authTag);

    const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return plaintext.toString('utf8');
  }
}
