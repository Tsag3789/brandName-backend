import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { createHash } from 'crypto';
import { TokenRepository } from './token.repository.js';

@Injectable()
export class TokenService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly configService : ConfigService,
        private readonly tokenRepo : TokenRepository
    ) {}

    findRefreshTokenByRefreshToken(refresh_token : string){
        const hashed_refresh_token = createHash('sha256').update(refresh_token).digest('hex')

        return this.tokenRepo.findRefreshTokenByRefreshTokenAndExpireDate(hashed_refresh_token)
    }

    registerRefreshToken(refresh_token : string , user_id : string){
        const hashed_refresh_token = createHash('sha256').update(refresh_token).digest('hex')

        return this.tokenRepo.registerRefreshToken(hashed_refresh_token , user_id)

    }

    async logout(refresh_token : string){
        const hashed_refresh_token = createHash('sha256').update(refresh_token).digest('hex')

        await this.tokenRepo.deleteRefreshToken(hashed_refresh_token)
    }

    generateAccessToken(user_id: string) {
        return this.jwtService.sign(
            { sub: user_id },
            {
                secret: this.configService.getOrThrow("JWT_ACCESS_SECRET"),
                expiresIn: this.configService.getOrThrow("JWT_ACCESS_EXPIRES_IN"),
            },
        );
    }

    generateRefreshToken(user_id: string) {
        return this.jwtService.sign(
            { sub: user_id },
            {
                secret: this.configService.getOrThrow("JWT_REFRESH_SECRET"),
                expiresIn: this.configService.getOrThrow("JWT_REFRESH_EXPIRES_IN"),
            },
        );
    }

    verifyAccessToken(token: string) {
        return this.jwtService.verify(token, {
            secret: this.configService.getOrThrow("JWT_ACCESS_SECRET"),
        });
    }

    verifyRefreshToken(token: string) {
        return this.jwtService.verify(token, {
            secret: this.configService.getOrThrow("JWT_REFRESH_SECRET"),
        });
    }
    generateTokens(userId : string){
        const access_token = this.generateAccessToken(userId)
        const refresh_token = this.generateRefreshToken(userId)

        return { access_token , refresh_token }
    }
}
