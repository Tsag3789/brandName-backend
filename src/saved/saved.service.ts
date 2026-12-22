import { Injectable } from '@nestjs/common';
import { SavedRepository } from './saved.repository.js';
import { SavedType } from './types.js';
@Injectable()
export class SavedService {

    constructor (
        private readonly savedRepo : SavedRepository
    ) {}


    async getSaved(user_id : string){
        return await this.savedRepo.getSaved(user_id)
    }

    async saveProduct(user_id : string , product_id : string){
        return await this.savedRepo.saveProduct(user_id , product_id)
    }
    async unSaveProduct(user_id : string , product_id : string){
        return await this.savedRepo.unSaveProduct(user_id , product_id)
    }
}
