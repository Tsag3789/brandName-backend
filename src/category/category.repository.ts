import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class CategoryRepository {
    constructor(private readonly db: DatabaseService) {}

    async findAll() {
        const categories = await this.db.query(
            `
                SELECT * from categories
            `,
        );
        return categories.rows;
    }

    async findProductImgByCategoryId(category_id: string) {
        const result = await this.db.query(
            `
            SELECT pi.image_url
            FROM products p
            JOIN product_imgs pi ON pi.product_id = p.id
            WHERE p.category_id = $1
            LIMIT 1
        `,
            [category_id],
        );

        console.log(result.rows[0])

        return result.rows[0] ?? null;
    }
}
