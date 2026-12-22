import { Injectable } from '@nestjs/common';
import { OrdersDto } from './dto/dtos.js';
import { OrdersRepository } from './orders.repository.js';

@Injectable()
export class OrdersService {

    constructor (
        private readonly ordersRepo : OrdersRepository
    ) {}

    async getOrders(user_id : string , query : OrdersDto){
        return await this.ordersRepo.getOrders(user_id , query)
    }
}
