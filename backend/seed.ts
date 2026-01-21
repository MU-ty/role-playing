import * as mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(__dirname, '.env') });

const uri = process.env.MONGODB_URI;

const CharacterSchema = new mongoose.Schema({
  name: String,
  title: String,
  description: String,
  personality: String,
  avatar: String,
});

const Character = mongoose.model('Character', CharacterSchema);

const characters = [
  {
    name: '诸葛亮',
    title: '蜀汉丞相',
    description: '三国时期天才谋略家，以忠诚和智慧著称。',
    personality: '沉稳、睿智、谦虚',
    avatar: '',
  },
  {
    name: '艾莉丝',
    title: '异世界魔法师',
    description: '来自魔法世界的少女，对一切都充满好奇。',
    personality: '活泼、乐观、爱冒险',
    avatar: '',
  },
  {
    name: '福尔摩斯',
    title: '名侦探',
    description: '住在贝克街221B的侦探，极其擅长观察和推理。',
    personality: '理性、孤傲、敏锐',
    avatar: '',
  }
];

async function seed() {
  if (!uri) {
    console.error('MONGODB_URI not found');
    return;
  }
  
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
    
    // 清除现有数据
    await Character.deleteMany({});
    
    // 插入新数据
    await Character.insertMany(characters);
    console.log('3 characters seeded');
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.connection.close();
  }
}

seed();
