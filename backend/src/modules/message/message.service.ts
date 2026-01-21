import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Message, MessageDocument } from './message.entity';

@Injectable()
export class MessageService {
  constructor(
    @InjectModel(Message.name)
    private readonly messageModel: Model<MessageDocument>,
  ) {}

  async create(conversationId: string, sender: 'user' | 'character', content: string, imageUrl?: string): Promise<Message> {
    const message = new this.messageModel({
      conversationId: new Types.ObjectId(conversationId),
      sender,
      content,
      imageUrl,
    });
    return message.save();
  }

  async findByConversation(conversationId: string): Promise<Message[]> {
    return this.messageModel
      .find({ conversationId: new Types.ObjectId(conversationId) })
      .sort({ createdAt: 1 })
      .exec();
  }
}
