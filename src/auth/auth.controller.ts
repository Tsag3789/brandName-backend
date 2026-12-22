import {
    Body,
    Controller,
    Delete,
    Headers,
    Post,
    Req,
    Res,
    UnauthorizedException,
} from '@nestjs/common';
import { AuthDto, VerifyDto } from './dto/dtos.js';
import { AuthService } from './auth.service.js';
import { TokenService } from '../security/token/token.service.js';
import { TokenRepository } from '../security/token/token.repository.js';
import type { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly tokenService: TokenService,
        private readonly tokenRepo: TokenRepository,
        private readonly configService: ConfigService,
    ) {}

    @Post()
    auth(@Body() body: AuthDto) {
        return this.authService.auth(body);
    }
    @Post('verify')
    async verify(
        @Body() body: VerifyDto,
        @Headers('user-agent') userAgent: string,
        @Res({ passthrough: true }) res: Response,
    ) {
        console.log('🔥 VERIFY ENDPOINT HIT');
        console.log('BODY:', body);
        console.log('USER AGENT:', userAgent);

        const user = await this.authService.verify(body);

        const { access_token, refresh_token } =
            this.tokenService.generateTokens(user.id);
        console.log(access_token);
        console.log(refresh_token);

        await this.tokenService.registerRefreshToken(refresh_token, user.id);

        //return tokens to client
        res.cookie('refresh_token', refresh_token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: '/auth',
        });

        res.cookie('access_token', access_token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 15 * 60 * 1000,
            path: '/',
        });

        return true;
    }

    @Post('refresh')
    async refresh(
        @Req() request: Request,
        @Res({ passthrough: true }) res: Response,
    ) {
        const refresh_token = request.cookies?.refresh_token;

        if (!refresh_token) {
            throw new UnauthorizedException('Refresh token missing');
        }

        const access_token = await this.authService.refresh(refresh_token);

        res.cookie('access_token', access_token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 15 * 60 * 1000,
            path: '/',
        });
    }

    @Delete('logout')
    async logout(
        @Req() req: Request,
        @Res({ passthrough: true }) res: Response,
    ) {
        const refresh_token = req.cookies?.refresh_token;
        console.log(`Refresh Token : ${refresh_token}`)
        if (refresh_token) {
            await this.authService.logout(refresh_token);
        }

        res.clearCookie('access_token', { path: '/' });
        res.clearCookie('refresh_token', { path: '/auth' });
    }
}
