import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Character, CharacterDocument } from './character.entity'

@Injectable()
export class CharacterService {
  constructor(
    @InjectModel(Character.name) private readonly characterModel: Model<CharacterDocument>,
  ) {}

  async findAll(): Promise<Character[]> {
    return this.characterModel.find().exec()
  }

  async findById(id: string): Promise<Character | null> {
    return this.characterModel.findById(id).exec()
  }

  async create(data: Partial<Character>): Promise<Character> {
    const character = new this.characterModel(data)
    return character.save()
  }

  async update(id: string, data: Partial<Character>): Promise<Character | null> {
    return this.characterModel.findByIdAndUpdate(id, data, { new: true }).exec()
  }

  async delete(id: string): Promise<void> {
    await this.characterModel.findByIdAndDelete(id).exec()
  }
}
