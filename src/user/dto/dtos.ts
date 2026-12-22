import { IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class UpdateUserDto {
    @IsOptional()
    @IsString()
    @MinLength(1)
    @MaxLength(50)
    first_name?: string;

    @IsOptional()
    @IsString()
    @MinLength(1)
    @MaxLength(50)
    last_name?: string;

    @IsOptional()
    @IsString()
    @Matches(/^\d{8}$/, {
        message: 'Phone number must contain exactly 8 digits',
    })
    phone_number?: string;
}