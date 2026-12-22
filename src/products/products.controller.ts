import {
    BadRequestException,
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Query,
} from '@nestjs/common';

import { ProductsService } from './products.service.js';
import { ProductOfCartType } from './types.js';
import { SearchProductsDto, SimiliarsDto } from './dto/dtos.js';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}

    // GET /products
    @Get()
    async findAll() {
        const products = await this.productsService.findAll();
        return { products };
    }

    @Get('search')
    async search(@Query() query: SearchProductsDto) {
        console.log('SEARCH ENDPOINT HIT');
        console.log(query);
        return this.productsService.search(query);
    }

    // GET /products/by-ids?ids=uuid1,uuid2
    @Get('by-ids/cart')
    async findByIdsForCart(@Query('ids') ids?: string) {
        if (!ids?.trim()) {
            return { products: [] };
        }

        const productIds = ids
            .split(',')
            .map((id) => id.trim())
            .filter(Boolean);

        if (productIds.length === 0) {
            return { products: [] };
        }

        const products =
            await this.productsService.findByIdsForCart(productIds);

        return { products };
    }

    @Get('by-ids')
    async findByIds(@Query('ids') ids: string) {
        const products = await this.productsService.findByIds(ids.split(','));

        return { products };
    }

    // GET /products/by-category?category_id=15
    @Get('by-category')
    async findByCategory(
        @Query('category_id', ParseIntPipe) category_id: number,
    ) {
        const products = await this.productsService.findByCategory(category_id);

        return { products };
    }

    @Get('similiars')
    async similiars(@Query() query: SimiliarsDto) {
        return await this.productsService.similiars(query);
    }

    @Get('top')
    async topRated(@Query('limit') limit?: string) {
        const parsedLimit = limit ? parseInt(limit, 15) : 15;

        if (!Number.isInteger(parsedLimit) || parsedLimit <= 0) {
            throw new BadRequestException('Invalid limit');
        }

        return this.productsService.topRated(parsedLimit);
    }
    @Get('recent')
    async recent(@Query('limit') limit?: string) {
        const parsedLimit = limit ? parseInt(limit, 15) : 15;

        if (!Number.isInteger(parsedLimit) || parsedLimit <= 0) {
            throw new BadRequestException('Invalid limit');
        }

        return this.productsService.recent(parsedLimit);
    }

    // GET /products/:id
    @Get(':id')
    async findById(@Param('id') id: string) {
        const product = await this.productsService.findById(id);
        return { product };
    }
}
