import { Module } from '@nestjs/common';
import { AddressController } from './address.controller.js';
import { AddressService } from './address.service.js';
import { DatabaseModule } from '../database/database.module.js';
import { AddressRepository } from './address.repository.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports : [AuthModule , DatabaseModule],
  controllers: [AddressController],
  providers: [AddressService , AddressRepository]
})
export class AddressModule {}
