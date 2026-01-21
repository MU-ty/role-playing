import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { MessageService } from './message.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('messages')
@UseGuards(JwtAuthGuard)
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Post()
  async create(
    @Body() body: { conversationId: string; sender: 'user' | 'character'; content: string; imageUrl?: string }
  ) {
    return this.messageService.create(body.conversationId, body.sender, body.content, body.imageUrl);
  }

  @Get('conversation/:conversationId')
  async findByConversation(@Param('conversationId') conversationId: string) {
    return this.messageService.findByConversation(conversationId);
  }
}
