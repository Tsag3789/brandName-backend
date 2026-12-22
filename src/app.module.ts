import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { SecurityModule } from './security/security.module.js';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module.js';
import { UserService } from './user/user.service.js';
import { AccountModule } from './account/account.module.js';
import { CartModule } from './cart/cart.module.js';
import { CategoryModule } from './category/category.module.js';
import { ProductsModule } from './products/products.module.js';
import { SavedController } from './saved/saved.controller.js';
import { SavedModule } from './saved/saved.module.js';
import { UserModule } from './user/user.module.js';
import { AddressModule } from './address/address.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { BrandsModule } from './brands/brands.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend',
    }),

    ConfigModule.forRoot({
      isGlobal : true,
    }),

    AuthModule,
    SecurityModule,
    DatabaseModule,
    AccountModule,
    CartModule,
    CategoryModule,
    ProductsModule,
    SavedModule,
    UserModule,
    AddressModule,
    OrdersModule,
    BrandsModule,
  ],
  controllers: [AppController],
  providers: [AppService, UserService],
})
export class AppModule {}
