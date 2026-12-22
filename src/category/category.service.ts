import { Injectable, NotFoundException } from '@nestjs/common';
import { CategoryRepository } from './category.repository.js';

@Injectable()
export class CategoryService {
    constructor (
        private readonly categoryRepo : CategoryRepository
    ){}

    async findAll(){
        return await this.categoryRepo.findAll()
    }

    async getCategoryImg(category_id: string) {
        const result = await this.categoryRepo
            .findProductImgByCategoryId(category_id);

        return result;
    }
}
