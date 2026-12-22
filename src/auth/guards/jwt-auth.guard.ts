import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

interface AuthenticatedRequest extends Request {
    user?: {
        sub: string;
    };
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        // 1. Get HTTP request
        const request = context
            .switchToHttp()
            .getRequest<AuthenticatedRequest>();

        // 2. Extract access token from cookie
        const token = request.cookies?.access_token;

        if (!token) {
            throw new UnauthorizedException('Access token required');
        }

        try {
            // 3. Verify token
            const payload = await this.jwtService.verifyAsync<{
                sub: string;
            }>(token, {
                secret: this.configService.getOrThrow<string>(
                    'JWT_ACCESS_SECRET',
                ),
            });

            // 4. Attach decoded payload to request
            request.user = payload;

            return true;
        } catch {
            throw new UnauthorizedException('Invalid or expired access token');
        }
    }
}
