import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import type { SessionStatus } from '@discord-utils/shared';
import { Schema as MongooseSchema, type HydratedDocument, type Types } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

@Schema({
  collection: 'sessions',
  timestamps: true,
})
export class Session {
  @Prop({ type: String, required: true, unique: true })
  sessionId: string;

  @Prop({ type: String, required: true, unique: true })
  tokenHash: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: User.name, required: true, index: true })
  userId: Types.ObjectId;

  @Prop({ type: String, required: true, index: true })
  discordId: string;

  @Prop({ type: Boolean, required: true, default: true, index: true })
  isActive: boolean;

  @Prop({
    type: String,
    required: true,
    enum: ['active', 'logged_out', 'expired', 'revoked'],
    default: 'active',
    index: true,
  })
  status: SessionStatus;

  @Prop({ type: Date, required: true })
  firstLoginAt: Date;

  @Prop({ type: Date, required: true })
  lastActiveAt: Date;

  @Prop({ type: Date, required: true, index: true })
  expiresAt: Date;

  @Prop({ type: Date, default: null })
  loggedOutAt: Date | null;

  @Prop({ type: String, default: null })
  logoutReason: string | null;

  @Prop({ type: String, default: null })
  ipAddress: string | null;

  @Prop({ type: String, default: null })
  lastIpAddress: string | null;

  @Prop({ type: String, default: null })
  userAgent: string | null;

  createdAt?: Date;
  updatedAt?: Date;
}

export type SessionDocument = HydratedDocument<Session>;
export const SessionSchema = SchemaFactory.createForClass(Session);

SessionSchema.index({ userId: 1, isActive: 1 });
SessionSchema.index({ discordId: 1, createdAt: -1 });
