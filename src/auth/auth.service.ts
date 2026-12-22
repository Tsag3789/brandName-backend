import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthDto, VerifyDto } from './dto/dtos.js';
import { OTPService } from '../security/otp/otp.service.js';
import { UserRepository } from '../user/user.repository.js';
import { TokenService } from '../security/token/token.service.js';
import { TokenRepository } from '../security/token/token.repository.js';

@Injectable()
export class AuthService {
    constructor(
        private readonly otpService: OTPService,
        private readonly userRepo: UserRepository,
        private readonly tokenService: TokenService,
        private readonly tokenRepo : TokenRepository,
    ) {}

    async auth(body: AuthDto) {
        const exists = await this.otpService.checkExists(body.email);
        if (exists) return { message: 'Code is not expired yet' };

        const added = await this.otpService.generateCode(body.email);
        return added;
    }

    async verify(body: VerifyDto) {
        const { email, code } = body;

        //await this.otpService.checkCode(email, code); //!!! checking Code

        const user = await this.userRepo.findByEmail(email);

        if (user) {
            return user;
        }

        return this.userRepo.register(email);
    }

    async refresh(refresh_token: string) {
        const token =
            await this.tokenService.findRefreshTokenByRefreshToken(
                refresh_token,
            );

        if (!token) {
            throw new UnauthorizedException('Refresh token expired');
        }

        const access_token = this.tokenService.generateAccessToken(
            token.user_id,
        );

        return access_token;
    }

    async logout(refresh_token : string){
        await this.tokenService.logout(refresh_token)
    }
}
