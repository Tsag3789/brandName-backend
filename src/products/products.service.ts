import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { ProductsRepository } from './products.repository.js';
import { ProductCard, ProductOfCartType } from './types.js';
import { SearchProductsDto, SimiliarsDto } from './dto/dtos.js';

@Injectable()
export class ProductsService {
    constructor(
        private readonly productsRepo : ProductsRepository
    ) {}

    async findAll(){
        return await this.productsRepo.findAll()
    }

    async findById(id : string){
        return await this.productsRepo.findById(id)
    }

    async findByIdsForCart(ids : string[]) : Promise<ProductOfCartType[]>{
        return await this.productsRepo.findByIdsForCart(ids)
    }

    async findByIds(ids : string[]) : Promise<ProductCard[]>{
        return await this.productsRepo.findByIds(ids)
    }

    async findByCategory(category_id : number){
        return await this.productsRepo.findByCategory(category_id)
    }

    async search(query : SearchProductsDto){
        return await this.productsRepo.search(query)
    }

    async topRated(limit : number){
        return await this.productsRepo.topRated(limit)
    }

    async recent(limit : number){
        return this.productsRepo.recent(limit)
    }

    async similiars(query : SimiliarsDto){
        return await this.productsRepo.similiars(query)
    }
}
