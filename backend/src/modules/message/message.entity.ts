import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'

export type MessageDocument = HydratedDocument<Message>

@Schema({ timestamps: true })
export class Message {
  @Prop({ type: Types.ObjectId, ref: 'Conversation', required: true })
  conversationId: Types.ObjectId

  @Prop({ enum: ['user', 'character'], required: true })
  sender: 'user' | 'character'

  @Prop({ required: true })
  content: string

  @Prop({ type: String, default: null })
  imageUrl: string | null

  @Prop({ default: Date.now })
  createdAt: Date
}

export const MessageSchema = SchemaFactory.createForClass(Message)
