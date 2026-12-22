import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { AccountService } from './account.service.js';
import { Request } from 'express';

@Controller('account')
export class AccountController {
    constructor(
        private readonly accountService : AccountService
    ){}

    @UseGuards(JwtAuthGuard)
    @Get()
    getProfile(@Req() req : Request & { user : any }){
        const user_id = req.user.sub

        return this.accountService.getProfile(user_id)

    }
}
