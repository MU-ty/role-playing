import { Controller, Get, Post, Body, Param, Delete, UseGuards, Request, Put } from '@nestjs/common';
import { ConversationService } from './conversation.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('conversations')
@UseGuards(JwtAuthGuard)
export class ConversationController {
  constructor(private readonly conversationService: ConversationService) {}

  @Post()
  async create(@Request() req, @Body() body: { characterId: string; title?: string }) {
    return this.conversationService.create(req.user.userId, body.characterId, body.title);
  }

  @Get()
  async findAll(@Request() req) {
    return this.conversationService.findByUser(req.user.userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.conversationService.findById(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body('title') title: string) {
    return this.conversationService.updateTitle(id, title);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.conversationService.delete(id);
  }
}
