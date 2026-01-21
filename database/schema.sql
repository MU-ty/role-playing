-- 用户表
CREATE TABLE IF NOT EXISTS `users` (
  `id` VARCHAR(36) PRIMARY KEY,
  `username` VARCHAR(255) UNIQUE NOT NULL,
  `email` VARCHAR(255) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 角色表
CREATE TABLE IF NOT EXISTS `characters` (
  `id` VARCHAR(36) PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `description` LONGTEXT,
  `personality` JSON,
  `avatar` VARCHAR(500),
  `createdBy` VARCHAR(36),
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`createdBy`) REFERENCES `users`(`id`)
);

-- 对话表
CREATE TABLE IF NOT EXISTS `conversations` (
  `id` VARCHAR(36) PRIMARY KEY,
  `userId` VARCHAR(36) NOT NULL,
  `characterId` VARCHAR(36) NOT NULL,
  `title` VARCHAR(255),
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`characterId`) REFERENCES `characters`(`id`) ON DELETE CASCADE,
  INDEX (`userId`),
  INDEX (`characterId`)
);

-- 消息表
CREATE TABLE IF NOT EXISTS `messages` (
  `id` VARCHAR(36) PRIMARY KEY,
  `conversationId` VARCHAR(36) NOT NULL,
  `sender` ENUM('user', 'character') NOT NULL,
  `content` LONGTEXT NOT NULL,
  `imageUrl` VARCHAR(500),
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`conversationId`) REFERENCES `conversations`(`id`) ON DELETE CASCADE,
  INDEX (`conversationId`),
  INDEX (`createdAt`)
);

-- 文件表
CREATE TABLE IF NOT EXISTS `files` (
  `id` VARCHAR(36) PRIMARY KEY,
  `filename` VARCHAR(255) NOT NULL,
  `originalName` VARCHAR(255),
  `mimeType` VARCHAR(50),
  `size` BIGINT,
  `uploadedBy` VARCHAR(36),
  `uploadedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`uploadedBy`) REFERENCES `users`(`id`),
  INDEX (`uploadedAt`)
);
