import { Module } from '@nestjs/common';
import { CartController } from './cart.controller.js';
import { CartService } from './cart.service.js';
import { JwtModule } from '@nestjs/jwt';
import { CartRepository } from './cart.repository.js';
import { DatabaseModule } from '../database/database.module.js';

@Module({
  imports: [JwtModule , DatabaseModule],
  controllers: [CartController],
  providers: [CartService , CartRepository]
})
export class CartModule {}
