import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { ProductCard, ProductOfCartType } from './types.js';
import { SearchProductsDto, SimiliarsDto } from './dto/dtos.js';

@Injectable()
export class ProductsRepository {
    constructor(private readonly db: DatabaseService) {}

    async findAll() {
        const products = await this.db.query(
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
                    );
                
            `,
        );

        return products.rows;
    }

    async findById(id: string) {
        const result = await this.db.query(
            `
            SELECT 
                p.id,
                p.name,
                b.name AS brand_name,
                p.price,
                p.stock,
                p.sale_by_percent,
                p.description,
                p.ingredients,
                p.reviews,
                p.rating,
                p.category_id,
                p.brand_id,

                COALESCE(
                    JSON_AGG(
                        pi.image_url ORDER BY pi.position ASC
                    ) FILTER (WHERE pi.id IS NOT NULL),
                    '[]'
                ) AS images

            FROM products p

            JOIN brands b
                ON b.id = p.brand_id

            LEFT JOIN product_imgs pi
                ON p.id = pi.product_id

            WHERE p.id = $1

            GROUP BY p.id, b.id
        `,
            [id],
        );

        return result.rows[0] ?? null;
    }

    async findByIdsForCart(ids: string[]): Promise<ProductOfCartType[]> {
        if (ids.length === 0) return [];

        console.log('PRODUCT IDS:', JSON.stringify(ids));

        const result = await this.db.query(
            `
            SELECT
                p.id,
                p.name,
                p.price,
                p.sale_by_percent,
                p.stock,
                b.name AS brand_name,
                pi.image_url AS img
            FROM products p
            JOIN brands b
                ON p.brand_id = b.id
            LEFT JOIN LATERAL (
                SELECT image_url
                FROM product_imgs
                WHERE product_id = p.id
                ORDER BY is_primary DESC, position ASC
                LIMIT 1
            ) pi ON true
            WHERE p.id = ANY($1::uuid[])
        `,
            [ids],
        );

        return result.rows;
    }

    async findByIds(ids: string[]): Promise<ProductCard[]> {
        if (ids.length === 0) return [];

        console.log('PRODUCT IDS:', JSON.stringify(ids));
        const result = await this.db.query(
            `
                SELECT
                    p.id,
                    p.name,
                    p.price,
                    p.sale_by_percent,
                    p.stock,
                    p.reviews,
                    p.rating,
                    b.name AS brand_name,
                    pi.image_url AS img
                FROM products p
                JOIN brands b
                    ON b.id = p.brand_id
                LEFT JOIN LATERAL (
                    SELECT image_url 
                    FROM product_imgs
                    WHERE product_id = p.id
                    ORDER BY is_primary DESC, position ASC
                    LIMIT 1 
                ) pi ON true
                WHERE p.id = ANY($1::uuid[])

            `,
            [ids],
        );

        return result.rows;
    }

    async findByCategory(category_id: number) {
        const result = await this.db.query(
            `
                SELECT
                    p.id,
                    p.name,
                    p.price,
                    p.sale_by_percent,
                    p.stock,
                    p.reviews,
                    p.rating,
                    b.name AS brand_name,
                    pi.image_url AS img
                FROM products p
                JOIN brands b
                    ON p.brand_id = b.id
                LEFT JOIN LATERAL (
                    SELECT image_url
                    FROM product_imgs
                    WHERE product_id = p.id
                    ORDER BY is_primary DESC
                    LIMIT 1
                ) pi ON true
                WHERE p.category_id = $1;
            `,
            [category_id],
        );

        return result.rows;
    }

    async similiars({ category, brand, excludeId }: SimiliarsDto) {
        const result = await this.db.query(
            `
                SELECT 
                    p.id,
                    p.name,
                    p.price,
                    p.sale_by_percent,
                    p.stock,
                    p.reviews,
                    p.rating,
                    b.name AS brand_name,
                    pi.image_url AS img
                FROM products p
                JOIN brands b
                    ON b.id = p.brand_id
                LEFT JOIN LATERAL (
                    SELECT image_url
                    FROM product_imgs
                    WHERE p.id = product_id
                    ORDER BY is_primary DESC
                    LIMIT 1
                ) pi ON TRUE
                WHERE (p.brand_id = $1 OR p.category_id = $2) AND p.id != $3 

            `,
            [brand, category, excludeId],
        );

        return result.rows;
    }

    async topRated(limit?: number) {
        const result = await this.db.query(
            `
            SELECT
                p.id,
                p.name,
                p.price,
                p.sale_by_percent,
                p.rating,
                p.reviews,
                b.name AS brand,
                pi.image_url
            FROM products p
            JOIN brands b
                ON b.id = p.brand_id
            JOIN LATERAL (
                SELECT image_url
                FROM product_imgs
                WHERE product_id = p.id
                ORDER BY is_primary DESC
                LIMIT 1
            ) pi ON TRUE
            WHERE p.rating IS NOT NULL
            ORDER BY p.rating DESC, p.reviews DESC, p.created_at DESC
            LIMIT $1
        `,
            [limit],
        );

        return result.rows;
    }

    async recent(limit: number = 10) {
        const result = await this.db.query(
            `
            SELECT
                p.id,
                p.name,
                p.price,
                p.sale_by_percent,
                p.rating,
                p.reviews,
                b.name AS brand,
                pi.image_url
            FROM products p
            JOIN brands b
                ON b.id = p.brand_id
            JOIN LATERAL (
                SELECT image_url
                FROM product_imgs
                WHERE product_id = p.id
                ORDER BY is_primary DESC
                LIMIT 1
            ) pi ON TRUE
            ORDER BY p.created_at DESC
            LIMIT $1
        `,
            [limit],
        );

        return result.rows;
    }

    async search(query: SearchProductsDto) {
        const {
            query: search,
            minPrice,
            maxPrice,
            onSale,
            inStock,
            sort,
            category,
            rating,
            brand,
            excludeId,
            limit,
        } = query;

        const conditions: string[] = [];
        const values: unknown[] = [];

        const addCondition = (condition: string, value: unknown) => {
            values.push(value);
            conditions.push(condition.replace('?', `$${values.length}`));
        };

        // Search by product name
        if (search) {
            addCondition('p.name ILIKE ?', `%${search}%`);
        }

        // Minimum discounted price
        if (minPrice !== undefined) {
            addCondition(
                '(p.price * (100 - p.sale_by_percent) / 100) >= ?',
                minPrice,
            );
        }

        // Maximum discounted price
        if (maxPrice !== undefined) {
            addCondition(
                '(p.price * (100 - p.sale_by_percent) / 100) <= ?',
                maxPrice,
            );
        }

        // On sale
        if (onSale === true) {
            conditions.push('p.sale_by_percent > 0');
        }

        // In stock
        if (inStock === true) {
            conditions.push('p.stock > 0');
        }

        // Category
        if (category) {
            addCondition('p.category_id = ?', category);
        }

        // Brand
        if (brand) {
            addCondition('p.brand_id = ?', brand);
        }

        // Minimum rating
        if (rating !== undefined) {
            addCondition('p.rating >= ?', rating);
        }

        // Exclude current product
        if (excludeId) {
            addCondition('p.id != ?', excludeId);
        }

        const whereClause = conditions.length
            ? `WHERE ${conditions.join(' AND ')}`
            : '';

        // Sorting
        const sortOptions: Record<string, string> = {
            price_asc: `
            (p.price * (100 - p.sale_by_percent) / 100) ASC
        `,
            price_desc: `
            (p.price * (100 - p.sale_by_percent) / 100) DESC
        `,
            newest: 'p.created_at DESC',
        };

        const orderBy = sortOptions[sort ?? 'newest'] ?? sortOptions.newest;

        // Prioritize same-brand products when searching by category
        let brandPriority = '';

        if (brand && category) {
            values.push(brand);

            brandPriority = `
            CASE WHEN p.brand_id = $${values.length}
            THEN 0 ELSE 1 END,
        `;
        }

        // Limit
        let limitClause = '';

        if (limit !== undefined) {
            values.push(limit);
            limitClause = `LIMIT $${values.length}`;
        }

        const sql = `
        SELECT
            p.id,
            p.name,
            p.price,
            p.sale_by_percent,
            p.reviews,
            p.rating,
            p.stock,
            b.name AS brand_name,
            pi.image_url AS img
        FROM products p
        JOIN brands b ON b.id = p.brand_id

        LEFT JOIN LATERAL (
            SELECT image_url
            FROM product_imgs pi
            WHERE pi.product_id = p.id
            ORDER BY pi.is_primary DESC
            LIMIT 1
        ) pi ON TRUE

        ${whereClause}

        ORDER BY
            ${brandPriority}
            ${orderBy}

        ${limitClause}
    `;

        console.log('GENERATED SQL:', sql);
        console.log('SQL VALUES:', values);

        const result = await this.db.query(sql, values);

        return result.rows;
    }
}
