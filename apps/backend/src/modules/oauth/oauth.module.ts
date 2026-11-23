import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OAuth, OAuthSchema } from './schemas/oauth.schema';
import { OAuthService } from './oauth.service';
import { TokenCryptoService } from './token-crypto.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: OAuth.name, schema: OAuthSchema }])],
  providers: [TokenCryptoService, OAuthService],
  exports: [OAuthService, TokenCryptoService],
})
export class OAuthModule {}
