import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Schema as MongooseSchema, type HydratedDocument, type Types } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

@Schema({
  collection: 'oauth',
  timestamps: true,
})
export class OAuth {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: User.name, required: true, index: true })
  userId: Types.ObjectId;

  @Prop({ type: String, required: true, enum: ['discord'], default: 'discord' })
  provider: 'discord';

  @Prop({ type: String, required: true, index: true })
  discordId: string;

  @Prop({ type: String, required: true })
  accessToken: string;

  @Prop({ type: String, default: null })
  refreshToken: string | null;

  @Prop({ type: String, required: true, default: 'Bearer' })
  tokenType: string;

  @Prop({ type: [String], required: true, default: [] })
  scopes: string[];

  @Prop({ type: Date, required: true })
  expiresAt: Date;

  @Prop({ type: Date, default: null })
  lastRefreshedAt: Date | null;

  createdAt?: Date;
  updatedAt?: Date;
}

export type OAuthDocument = HydratedDocument<OAuth>;
export const OAuthSchema = SchemaFactory.createForClass(OAuth);

OAuthSchema.index({ provider: 1, discordId: 1 }, { unique: true });
