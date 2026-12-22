import { Injectable } from '@nestjs/common';

import { DatabaseService } from '../../database/database.service.js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TokenRepository {
    constructor(
        private readonly db: DatabaseService,
        private readonly configService : ConfigService
    ) {}

    async findRefreshTokenByRefreshTokenAndExpireDate(hashed_refresh_token : string){
        const token = await this.db.query(
            `
                SELECT user_id from refresh_tokens
                WHERE refresh_token = $1 AND NOW() < expires_at
            `,
            [hashed_refresh_token]
        )

        return token.rows[0] ?? null
    }

    async registerRefreshToken(refresh_token: string , user_id : string) {
        const result = await this.db.query(
            `
                INSERT INTO refresh_tokens (refresh_token , user_id , expires_at)
                VALUES ($1 , $2 , NOW() + $3::INTERVAL)
                RETURNING id
            `,
            [refresh_token , user_id , this.configService.getOrThrow<string>("JWT_REFRESH_EXPIRES_IN")],
        );

        return result.rows[0] ?? null;
    }

    async deleteRefreshToken(refresh_token : string){
        await this.db.query(
            `
                DELETE FROM refresh_tokens
                WHERE refresh_token = $1
            `,
            [refresh_token]
        )
    }


}
