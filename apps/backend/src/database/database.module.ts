import { Logger, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import type { Connection } from 'mongoose';
import type { AppEnv } from '../config/env.validation';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<AppEnv, true>) => {
        const logger = new Logger('MongoDB');
        const uri = config.get('MONGODB_URI', { infer: true });
        const dbName = config.get('MONGODB_DB_NAME', { infer: true });

        return {
          uri,
          dbName,
          serverSelectionTimeoutMS: 5_000,
          socketTimeoutMS: 45_000,
          onConnectionCreate: (connection: Connection) => {
            connection.on('connected', () => {
              logger.log(`Connected to MongoDB database "${connection.name}"`);
            });
            connection.on('disconnected', () => {
              logger.warn('MongoDB connection disconnected');
            });
            connection.on('error', (error: Error) => {
              logger.error(`MongoDB connection error: ${error.message}`);
            });
            return connection;
          },
        };
      },
    }),
  ],
})
export class DatabaseModule {}
