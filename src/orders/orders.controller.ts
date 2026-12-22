import { Controller, Query, Req, Res, UseGuards } from '@nestjs/common';
import { Get } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { OrdersDto } from './dto/dtos.js';
import { OrdersService } from './orders.service.js';
import type { AuthenticatedRequest } from '../auth/types/types.js';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) {}

    @Get()
    async getOrders(
        @Query() query: OrdersDto,
        @Req() req: AuthenticatedRequest,
    ) {
        console.log('GET /orders reached');
        console.log('Query:', query);

        const user_id = req.user.sub;

        return await this.ordersService.getOrders(user_id, query);
    }
}
