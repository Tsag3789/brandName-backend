import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { SecurityModule } from '../security/security.module.js';
import { UserRepository } from '../user/user.repository.js';
import { DatabaseModule } from '../database/database.module.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [DatabaseModule, JwtModule, SecurityModule],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard, UserRepository],
  exports: [JwtModule, JwtAuthGuard],
})
export class AuthModule {}
