import { Injectable } from '@nestjs/common';
import { CartRepository } from './cart.repository.js';
import { CartItem } from './types.js';

@Injectable()
export class CartService {
    constructor(private readonly cartRepo: CartRepository) {}

    async getCartByUserId(user_id: string) {
        return await this.cartRepo.getCartByUserId(user_id);
    }

    async add(user_id : string, product_id : string , quantity : string){
        return this.cartRepo.add(user_id , product_id , quantity)
    }

    async decrease(user_id : string , product_id : string){
        return this.cartRepo.decrease(user_id , product_id)
    }

    async remove(user_id : string , product_id : string){
        return this.cartRepo.remove(user_id , product_id)
    }
}
