
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
@Injectable()
export class BrandsRepository {
    constructor(
        private readonly db: DatabaseService
    ) {}

    async getBrands() {
        const result = await this.db.query(
            `
                SELECT *
                FROM brands
            `
        );

        return result.rows;
    }

    async getProductsByBrandId(brand_id: string) {
        const result = await this.db.query(
            `
                SELECT
                p.id,
                p.name,
                p.price,
                p.sale_by_percent,
                p.reviews,
                p.stock,
                p.rating,
                b.name AS brand_name,
                i.image_url
                FROM products p
                JOIN brands b
                    ON p.brand_id = b.id
                LEFT JOIN product_imgs i
                    ON p.id = i.product_id
                    AND (
                        i.is_primary = TRUE
                        OR (
                            i.position = 0
                            AND NOT EXISTS (
                                SELECT 1
                                FROM product_imgs pi
                                WHERE pi.product_id = p.id
                                AND pi.is_primary = TRUE
                            )
                        )
                    )
                WHERE p.brand_id = $1
                
            `,
            [brand_id]
        );

        return result.rows;
    }
}
