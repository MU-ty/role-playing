import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Conversation, ConversationDocument } from './conversation.entity';

@Injectable()
export class ConversationService {
  constructor(
    @InjectModel(Conversation.name)
    private readonly conversationModel: Model<ConversationDocument>,
  ) {}

  async create(userId: string, characterId: string, title?: string): Promise<Conversation> {
    const conversation = new this.conversationModel({
      userId: new Types.ObjectId(userId),
      characterId: new Types.ObjectId(characterId),
      title: title || '新对话',
    });
    return conversation.save();
  }

  async findByUser(userId: string): Promise<Conversation[]> {
    return this.conversationModel
      .find({ userId: new Types.ObjectId(userId) })
      .sort({ updatedAt: -1 })
      .exec();
  }

  async findById(id: string): Promise<Conversation | null> {
    return this.conversationModel.findById(id).exec();
  }

  async updateTitle(id: string, title: string): Promise<Conversation | null> {
    return this.conversationModel
      .findByIdAndUpdate(id, { title }, { new: true })
      .exec();
  }

  async delete(id: string): Promise<void> {
    await this.conversationModel.findByIdAndDelete(id).exec();
  }
}
