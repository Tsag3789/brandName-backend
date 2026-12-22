import { Injectable } from '@nestjs/common';
import { AccountRepository } from './account.repository.js';

@Injectable()
export class AccountService {
    constructor (
        private readonly accountRepo : AccountRepository
    ) {}

    getProfile(user_id : string){
        return this.accountRepo.getProfileById(user_id)
    }
}
