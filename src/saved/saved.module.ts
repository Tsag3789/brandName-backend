import { Module } from '@nestjs/common';
import { SavedController } from './saved.controller.js';
import { SavedService } from './saved.service.js';
import { DatabaseModule } from '../database/database.module.js';
import { SavedRepository } from './saved.repository.js';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports : [JwtModule,DatabaseModule],
  controllers: [SavedController],
  providers: [SavedService , SavedRepository]
})
export class SavedModule {}
