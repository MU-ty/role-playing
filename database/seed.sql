-- 插入示例角色
INSERT INTO `characters` (`id`, `name`, `description`, `personality`, `avatar`, `createdBy`, `createdAt`, `updatedAt`) VALUES
('char-001', '魔法少女小月', '一个充满魔法能力的少女，性格活泼开朗', 
  '{
    "traits": ["活泼", "善良", "坚强"],
    "likes": ["魔法", "正义", "朋友"],
    "dislikes": ["邪恶", "欺骗"],
    "background": "继承了古老魔法家族的血脉"
  }',
  '/avatars/moon-girl.png', NULL, NOW(), NOW()),

('char-002', '冷酷骑士艾伦', '一位来自遥远王国的骑士，沉默寡言但心地善良', 
  '{
    "traits": ["沉默", "坚定", "忠诚"],
    "likes": ["正义", "荣誉", "剑术"],
    "dislikes": ["背叛", "懦弱"],
    "background": "被诅咒的王国骑士，肩负救赎使命"
  }',
  '/avatars/knight-allen.png', NULL, NOW(), NOW()),

('char-003', '淘气精灵露娜', '一个调皮捣蛋的精灵，对一切都充满好奇', 
  '{
    "traits": ["淘气", "聪慧", "友善"],
    "likes": ["恶作剧", "魔法", "冒险"],
    "dislikes": ["无聊", "规则"],
    "background": "森林精灵，拥有神秘的自然魔法"
  }',
  '/avatars/elf-luna.png', NULL, NOW(), NOW());
