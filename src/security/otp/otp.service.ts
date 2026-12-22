import {
    BadRequestException,
    GoneException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { TokenService } from '../token/token.service.js';
import { HashingService } from '../hashing.service.js';
import { randomInt } from 'crypto';
import { OTPRepository } from './otp.repository.js';

@Injectable()
export class OTPService {
    constructor(
        private readonly tokenService: TokenService,
        private readonly hashingService: HashingService,
        private readonly otpRepo: OTPRepository,
    ) {}
    async checkExists(email : string){
        const otp = await this.otpRepo.findByEmailAndExpireDate(email)

        return otp !== null

    }

    async generateCode(email: string) {
        const code = randomInt(100000, 1000000).toString();

        console.log(`${email} code : ${code}`)

        const hashed_password = await this.hashingService.hash(code);
        const added = await this.otpRepo.generateCode(email, hashed_password);
        return code;
    }

    async checkCode(email: string, code: string) {
        const result = await this.otpRepo.findHashedCodeByEmail(email);
        if (!result)
            throw new GoneException('Таны кодны хугацаа дууссан байна. Дахин оролдоно уу');
        
        const { hashed_code } = result;
        const valid = await this.hashingService.verify(code, hashed_code);

        if (!valid)
            throw new BadRequestException(`Буруу код байна .Дахин оролдоно уу`);
        await this.otpRepo.deleteByEmailAndHashedCode(email , hashed_code)
    }
}
