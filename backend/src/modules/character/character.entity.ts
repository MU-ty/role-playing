import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'

export type CharacterDocument = HydratedDocument<Character>

@Schema({ timestamps: true })
export class Character {
  @Prop({ required: true })
  name: string

  @Prop({ required: true })
  description: string

  @Prop({ type: Object, default: null })
  personality: Record<string, any> | null

  @Prop({ type: String, default: null })
  avatar: string | null

  @Prop({ type: Types.ObjectId, ref: 'User', default: null })
  createdBy: Types.ObjectId | null

  @Prop({ default: Date.now })
  createdAt: Date

  @Prop({ default: Date.now })
  updatedAt: Date
}

export const CharacterSchema = SchemaFactory.createForClass(Character)
