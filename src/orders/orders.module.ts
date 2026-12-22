import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';
import { AuthModule } from '../auth/auth.module.js';
import { DatabaseModule } from '../database/database.module.js';
import { OrdersRepository } from './orders.repository.js';

@Module({
  imports : [AuthModule , DatabaseModule],
  controllers: [OrdersController],
  providers: [OrdersService , OrdersRepository]
})
export class OrdersModule {}
