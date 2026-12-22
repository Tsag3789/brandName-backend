import { Module } from '@nestjs/common';
import { CategoryController } from './category.controller.js';
import { CategoryService } from './category.service.js';
import { DatabaseModule } from '../database/database.module.js';
import { CategoryRepository } from './category.repository.js';

@Module({
  imports : [DatabaseModule],
  controllers: [CategoryController],
  providers: [CategoryService , CategoryRepository]
})
export class CategoryModule {}
