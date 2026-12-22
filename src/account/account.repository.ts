import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service.js";


@Injectable()
export class AccountRepository {
    constructor (
        private readonly db : DatabaseService
    ) {}

    async getProfileById(user_id : string){
        const user = await this.db.query(
            `
                SELECT first_name , last_name , email , phone_number
                FROM users
                WHERE id = $1
            `,
            [user_id]
        )

        return user.rows[0] ?? null
    }

}