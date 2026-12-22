
import { Injectable } from '@nestjs/common';
import { BrandsRepository } from './brands.repository.js';
@Injectable()
export class BrandsService {
    constructor(
        private readonly brandsRepository: BrandsRepository
    ) {}

    async getBrands() {
        return this.brandsRepository.getBrands();
    }

    async getProductsByBrandId(brand_id: string) {
        return this.brandsRepository.getProductsByBrandId(brand_id);
    }
}
