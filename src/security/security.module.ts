
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { TokenService } from './token/token.service.js';
import { HashingService } from './hashing.service.js';
import { OTPService } from './otp/otp.service.js';
import { OTPRepository } from './otp/otp.repository.js';
import { DatabaseModule } from '../database/database.module.js';
import { TokenRepository } from './token/token.repository.js';


@Module({
  imports: [JwtModule.register({}),DatabaseModule],
  providers: [TokenService, TokenRepository, HashingService , OTPService , OTPRepository],
  exports: [TokenService, TokenRepository, HashingService , OTPService , OTPRepository],
})
export class SecurityModule {}
