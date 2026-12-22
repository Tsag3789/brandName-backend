import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";


export class AuthDto{
    @IsEmail()
    @IsNotEmpty()
    email : string;
}

export class VerifyDto{
    @IsEmail()
    @IsNotEmpty()
    email : string;
    
    @Length(6,6) //OTP code's length is 6
    @IsNotEmpty()
    @IsString()
    code : string;
}