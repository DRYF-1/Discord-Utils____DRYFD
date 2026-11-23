import { Module } from '@nestjs/common';
import { OAuthModule } from '../oauth/oauth.module';
import { SessionsModule } from '../sessions/sessions.module';
import { UsersModule } from '../users/users.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { DiscordOAuthClient } from './discord-oauth.client';

@Module({
  imports: [UsersModule, SessionsModule, OAuthModule],
  controllers: [AuthController],
  providers: [DiscordOAuthClient, AuthService],
  exports: [AuthService],
})
export class AuthModule {}
