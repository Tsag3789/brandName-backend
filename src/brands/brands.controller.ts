
import { Controller, Get, Param } from '@nestjs/common';
import { BrandsService } from './brands.service.js';

@Controller('brands')
export class BrandsController {
    constructor(
        private readonly brandsService: BrandsService
    ) {}

    // GET /brands
    @Get()
    async getBrands() {
        return this.brandsService.getBrands();
    }

    // GET /brands/:brand_id/products
    @Get(':brand_id/products')
    async getProductsByBrandId(
        @Param('brand_id') brand_id: string
    ) {
        return this.brandsService.getProductsByBrandId(brand_id);
    }
}
