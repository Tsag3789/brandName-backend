import { Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';

@Injectable()
export class HashingService {

    async hash(password: string): Promise<string> {
        return await argon2.hash(password, {
            type: argon2.argon2id,
        });
    }

    async verify(
        password: string,
        hashed_password: string,
    ): Promise<boolean> {
        return await argon2.verify(hashed_password, password);
    }
}