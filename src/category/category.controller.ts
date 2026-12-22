import { Controller, Get, Param } from '@nestjs/common';
import { CategoryService } from './category.service.js';

@Controller('category')
export class CategoryController {
    constructor(
        private readonly categoryService : CategoryService
    ) {}


    @Get()
    async findAll(){
        const categories = await this.categoryService.findAll()
        return {
            categories
        }
    }

    @Get('img/:category_id')
    async getCategoryImg(
        @Param('category_id') category_id: string
    ) {
        return this.categoryService.getCategoryImg(category_id);
    }
}
