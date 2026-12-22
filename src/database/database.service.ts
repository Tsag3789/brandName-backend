import {
    Injectable,
    OnModuleDestroy,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { Pool, QueryResult } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
    private readonly pool: Pool;

    constructor(private readonly config: ConfigService) {
        this.pool = new Pool({
            connectionString: this.config.getOrThrow<string>(
                'DATABASE_URL1',
            ),

            ssl : {
                rejectUnauthorized : false
            }
        });
    }

    async query(
        sql: string,
        params?: any[],
    ): Promise<QueryResult> {
        return this.pool.query(sql, params);
    }

    async onModuleDestroy() {
        await this.pool.end();
    }
}