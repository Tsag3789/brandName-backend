import { Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { AuthenticatedRequest } from '../auth/types/types.js';
import { SavedService } from './saved.service.js';
import { SavedType } from './types.js';

@Controller('saved')
export class SavedController {
    constructor(private readonly savedService: SavedService) {}

    @UseGuards(JwtAuthGuard)
    @Get()
    async saved(
        @Req() req: AuthenticatedRequest,
    ){
        const user_id = req.user.sub;

        const result = await this.savedService.getSaved(user_id);

        return {
            saved: result,
        };
    }

    @UseGuards(JwtAuthGuard)
    @Post(':product_id')
    async saveProduct(
        @Req() req: AuthenticatedRequest,
        @Param('product_id') product_id: string,
    ) {
        const user_id = req.user.sub;

        return this.savedService.saveProduct(user_id, product_id);
    }
    @UseGuards(JwtAuthGuard)
    @Delete(':product_id')
    async unSaveProduct(
        @Req() req: AuthenticatedRequest,
        @Param('product_id') product_id: string,
    ) {
        
        const user_id = req.user.sub;

        return this.savedService.unSaveProduct(user_id, product_id);
    }

}
