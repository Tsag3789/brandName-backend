import { BadRequestException, Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { UpdateUserDto } from './dto/dtos.js';

@Injectable()
export class UserRepository {
    constructor(private readonly db: DatabaseService) {}

    async findByEmail(email: string) {
        const user = await this.db.query(
            `
                SELECT id , first_name , last_name , phone_number
                FROM users
                WHERE email = $1
            `,
            [email],
        );
        return user.rows[0] ?? null;
    }

    async register(email: string) {
        const user = await this.db.query(
            `
                INSERT INTO users (email)
                VALUES ($1)
                RETURNING id
            `,
            [email],
        );

        return user.rows[0] ?? null;
    }

    async getUser(user_id: string) {
        const result = await this.db.query(
            `
                SELECT
                    first_name,
                    last_name,
                    email,
                    phone_number
                FROM users
                WHERE id = $1
            `,
            [user_id],
        );

        console.log(result.rows[0]);

        return result.rows[0];
    }

    async patchUser(user_id: string, body: UpdateUserDto) {
        const fields = [];
        const values = [];

        if (body.first_name !== undefined) {
            values.push(body.first_name);
            fields.push(`first_name = $${values.length}`);
        }

        if (body.last_name !== undefined) {
            values.push(body.last_name);
            fields.push(`last_name = $${values.length}`);
        }

        if (body.phone_number !== undefined) {
            values.push(body.phone_number);
            fields.push(`phone_number = $${values.length}`);
        }

        if (fields.length === 0) {
            throw new BadRequestException('No fields to update');
        }

        values.push(user_id);

        const query = `
                        UPDATE users
                        SET ${fields.join(', ')}
                        WHERE id = $${values.length}
                        RETURNING id, first_name, last_name, phone_number
                    `;

        const result = await this.db.query(query, values);

        return result.rows[0] ?? null
    }
}
