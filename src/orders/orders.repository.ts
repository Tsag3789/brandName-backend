import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { OrdersDto } from './dto/dtos.js';

@Injectable()
export class OrdersRepository {
    constructor(private readonly db: DatabaseService) {}

    async getOrders(
        user_id: string,
        { query, status }: OrdersDto,
    ) {
        const result = await this.db.query(
            `
                SELECT
                    o.id,
                    o.status,
                    o.total,
                    o.delivery_price,
                    o.created_at::text AS created_at,

                    (
                    SELECT json_build_object(
                        'city', a.city,
                        'district', a.district,
                        'khoroo', a.khoroo,
                        'additional_info', a.additional_info
                    )
                    FROM addresses a
                    WHERE a.id = o.address_id
                    ) AS address,

                    COALESCE(
                    (
                        SELECT json_agg(
                        json_build_object(
                            'id', oi.product_id,
                            'img', (
                                SELECT pi.image_url
                                FROM product_imgs pi
                                WHERE pi.product_id = p.id
                                ORDER BY pi.is_primary DESC, pi.position ASC
                                LIMIT 1
                            ),
                            'brand', b.name,
                            'name', p.name,
                            'quantity', oi.quantity,
                            'price', oi.price,
                            'saled_price', oi.sale_price
                        )
                        ORDER BY oi.id
                        )
                        FROM order_items oi
                        JOIN products p ON p.id = oi.product_id
                        JOIN brands b ON b.id = p.brand_id
                        WHERE oi.order_id = o.id
                    ),
                    '[]'::json
                    ) AS products

                FROM orders o

                WHERE o.user_id = $1

                    AND ($2::text IS NULL OR o.status::text = $2)

                    AND (
                    $3::text IS NULL
                    OR o.id::text ILIKE '%' || $3 || '%'
                    OR EXISTS (
                        SELECT 1
                        FROM order_items oi
                        JOIN products p ON p.id = oi.product_id
                        JOIN brands b ON b.id = p.brand_id
                        WHERE oi.order_id = o.id
                        AND (
                            p.name ILIKE '%' || $3 || '%'
                            OR b.name ILIKE '%' || $3 || '%'
                        )
                    )
                    )

                ORDER BY o.created_at DESC
                `,
            [user_id, status ?? null, query?.trim() || null],
        );

        return result.rows;
    }
}
