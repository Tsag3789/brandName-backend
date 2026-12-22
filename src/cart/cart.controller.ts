import {
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Query,
    Req,
    Res,
    UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { AuthenticatedRequest } from '../auth/types/types.js';
import { CartService } from './cart.service.js';
import type { Response } from 'express';
import { CartItem } from './types.js';

@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
    constructor(private readonly cartService: CartService) {}

    @Get()
    async cart(@Req() req: AuthenticatedRequest) {
        const user_id = req.user.sub;

        console.log(`The user who requested cart id is ${user_id}`);

        const result: CartItem[] =
            await this.cartService.getCartByUserId(user_id);

        return {
            cart: result,
        };
    }

    @Post(':id')
    async add(
        @Param('id') id: string,
        @Query('quantity') quantity: string,
        @Req() req: AuthenticatedRequest,
    ) {
        const user_id = req.user.sub;

        console.log(`Adding to Cart quantity = ${quantity} product_id = ${id}`)

        return this.cartService.add(user_id, id, quantity);
    }

    @Patch(':id')
    async decrease(
        @Param('id') id: string,
        @Req() req : AuthenticatedRequest
    ){
        const user_id = req.user.sub

        return this.cartService.decrease(user_id , id)
    }

    @Delete(':id')
    async remove(
        @Param('id') id: string,
        @Req() req : AuthenticatedRequest
    ){
        const user_id = req.user.sub

        return this.cartService.remove(user_id , id)
    }
}
