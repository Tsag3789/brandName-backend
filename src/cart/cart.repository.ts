import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';

type CartItem = {
    product_id: string;
    quantity: number;
};

@Injectable()
export class CartRepository {
    constructor(private readonly db: DatabaseService) {}

    async getCartByUserId(user_id: string){
        const result = await this.db.query(
            `
                SELECT product_id, quantity
                FROM carts
                WHERE user_id = $1
            `,
            [user_id],
        );

        console.log(result.rows)

        return result.rows;
    }

    async add(user_id: string, product_id: string, quantity: string) {
        await this.db.query(
            `
                INSERT INTO carts (user_id, product_id, quantity)
                VALUES ($1, $2, $3)
                ON CONFLICT (user_id, product_id)
                DO UPDATE SET
                    quantity = carts.quantity + EXCLUDED.quantity;
            `,
            [user_id, product_id, quantity],
        );
    }

    async decrease(user_id: string, product_id: string) {
        await this.db.query(
            `
            UPDATE carts
            SET quantity = quantity - 1
            WHERE user_id = $1
            AND product_id = $2
            AND quantity > 1
        `,
            [user_id, product_id],
        );
    }

    async remove(user_id: string, product_id: string) {
        await this.db.query(
            `
                DELETE FROM carts
                WHERE user_id = $1 AND product_id = $2
            `,
            [user_id, product_id],
        );
    }
}
