import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service.js";
import { SavedType } from "./types.js";

@Injectable()
export class SavedRepository {
    constructor (
        private readonly db : DatabaseService
    ) {}

    async getSaved(user_id : string){
        const result = await this.db.query(
            `
                SELECT product_id
                FROM saved
                WHERE user_id = $1
            `,
            [user_id]
        )

        console.log(result.rows)
        return result.rows
    }

    async saveProduct(user_id : string , product_id : string){
        await this.db.query(
            `
                INSERT INTO saved(user_id , product_id)
                VALUES($1 , $2)
                ON CONFLICT (user_id , product_id) DO NOTHING
            `,
            [user_id , product_id]
        )
    }

    async unSaveProduct(user_id : string , product_id : string){
        await this.db.query(
            `
                DELETE FROM saved
                WHERE user_id = $1 AND product_id = $2
            `,
            [user_id , product_id]
        )
    }
}