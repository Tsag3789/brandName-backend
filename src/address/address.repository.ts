import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { CreateAddressDto, UpdateAddressDto } from './dto/dtos.js';

@Injectable()
export class AddressRepository {
    constructor(private readonly db: DatabaseService) {}

    async addAddress(
        user_id: string,
        {
            name,
            phone_number,
            city,
            district,
            khoroo,
            additional_info,
        }: CreateAddressDto,
    ) {
        const result = await this.db.query(
            `
        INSERT INTO addresses (
          user_id,
          name,
          phone_number,
          city,
          district,
          khoroo,
          additional_info
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
      `,
            [
                user_id,
                name,
                phone_number,
                city,
                district,
                khoroo,
                additional_info ?? null,
            ],
        );

        console.log(`Created Address : ${result.rows[0]}`)

        return result.rows[0];
    }

    async getAddresses(user_id: string) {
        const result = await this.db.query(
            `
                SELECT id , name , phone_number , city , district , khoroo , additional_info 
                FROM addresses
                WHERE user_id = $1
            `,
            [user_id],
        );

        return result.rows;
    }

    async updateAddress(
        user_id: string,
        id: string,
        address: UpdateAddressDto,
    ) {
        const columnMap: Record<string, string> = {
            name: 'name',
            phone_number: 'phone_number',
            city: 'city',
            district: 'district',
            khoroo: 'khoroo',
            additional_info: 'additional_info',
        };

        const entries = Object.entries(address).filter(
            ([key, value]) => columnMap[key] && value !== undefined,
        );

        if (entries.length === 0) {
            return null;
        }

        const values = entries.map(([, value]) => value);

        const setClause = entries
            .map(([key], index) => `${columnMap[key]} = $${index + 1}`)
            .join(', ');

        values.push(id, user_id);

        const query = `
                UPDATE addresses
                SET ${setClause}
                WHERE id = $${values.length - 1}
                    AND user_id = $${values.length}
                RETURNING *;
        `;

        const result = await this.db.query(query, values);

        return result.rows[0] ?? null;
    }

    // DELETE
    async deleteAddress(user_id: string, id: string) {
        const query = `
                DELETE FROM addresses
                WHERE id = $1 AND user_id = $2
                RETURNING id;
                `;

        const result = await this.db.query(query, [id, user_id]);

        return result.rows[0] ?? null;
    }
}
