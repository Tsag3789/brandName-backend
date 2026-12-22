import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { UserService } from './user.service.js';
import type { AuthenticatedRequest } from '../auth/types/types.js';
import { UpdateUserDto } from './dto/dtos.js';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @UseGuards(JwtAuthGuard)
    @Get()
    async getUser(@Req() req: AuthenticatedRequest) {
        const user_id = req.user.sub;

        return await this.userService.getUser(user_id);
    }

    @UseGuards(JwtAuthGuard)
    @Patch()
    async patchUser(
        @Req() req: AuthenticatedRequest,
        @Body() body: UpdateUserDto,
    ) {
        const user_id = req.user.sub;

        return await this.userService.patchUser(user_id , body);
    }
}
