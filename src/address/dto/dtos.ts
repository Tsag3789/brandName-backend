import {
    IsString,
    IsNotEmpty,
    IsOptional,
    MaxLength,
    Matches,
} from 'class-validator';

import { PartialType } from '@nestjs/mapped-types';

export class CreateAddressDto {

    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    name: string;

    @IsString()
    @Matches(/^\d{8}$/, {
        message: 'Phone number must contain exactly 8 digits',
    })
    phone_number: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(30)
    city: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(30)
    district: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(30)
    khoroo: string;

    @IsOptional()
    @IsString()
    @MaxLength(300)
    additional_info?: string;
}

export class UpdateAddressDto extends PartialType(CreateAddressDto) {}
