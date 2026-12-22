import { Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository.js';
import { UpdateUserDto } from './dto/dtos.js';

@Injectable()
export class UserService {
    constructor (
        private readonly userRepo : UserRepository
    ) {}

    async getUser(user_id : string){
        return await this.userRepo.getUser(user_id)
    }

    async patchUser(user_id : string , body : UpdateUserDto){
        return await this.userRepo.patchUser(user_id , body)
    }
    
}
