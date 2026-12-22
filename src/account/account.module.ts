import { Module } from '@nestjs/common';
import { AccountController } from './account.controller.js';
import { AccountService } from './account.service.js';
import { AuthModule } from '../auth/auth.module.js';
import { AccountRepository } from './account.repository.js';
import { DatabaseModule } from '../database/database.module.js';
@Module({
  imports: [AuthModule , DatabaseModule],
  controllers: [AccountController],
  providers: [AccountService , AccountRepository]
})
export class AccountModule {}
