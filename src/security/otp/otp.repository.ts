import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class OTPRepository {
    constructor(
        private readonly db: DatabaseService,
        private readonly configService: ConfigService,
    ) {}

    async generateCode(email: string, hashed_code: string) {
        const result = await this.db.query(
            `
            INSERT INTO otps (email, hashed_code, expires_at)
            VALUES (
                $1,
                $2,
                NOW() + $3::INTERVAL
            )
            RETURNING id
        `,
            [
                email,
                hashed_code,
                this.configService.getOrThrow<string>('OTP_EXPIRES_IN'),
            ],
        );

        return result.rowCount === 1
    }

    async findHashedCodeByEmail(email : string){
        const result = await this.db.query(
            `
                SELECT hashed_code , expires_at from otps
                WHERE email = $1 AND expires_at > NOW()
            `,
            [email]
        )

        return result.rows[0] ?? null
    }

    async findByEmailAndExpireDate(email : string){
        const result = await this.db.query(
            `
                SELECT id from otps
                WHERE email = $1 AND expires_at > NOW()
            `,
            [email]
        )

        return result.rows[0] ?? null
    }

    async deleteByEmailAndHashedCode(email : string , hashed_code : string){
        const deletion = await this.db.query(
            `
                DELETE from otps
                WHERE email = $1 AND hashed_code = $2
            `,
            [email , hashed_code]
        )

        return deletion.rows[0] ?? null
    }
}
