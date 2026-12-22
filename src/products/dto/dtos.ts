import {
    IsBoolean,
    IsIn,
    IsInt,
    IsNumber,
    IsOptional,
    IsString,
    Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class SearchProductsDto {
    @IsOptional()
    @IsString()
    query?: string;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    minPrice?: number;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    maxPrice?: number;

    @IsOptional()
    @Type(() => Boolean)
    @IsBoolean()
    onSale?: boolean;

    @IsOptional()
    @Type(() => Boolean)
    @IsBoolean()
    inStock?: boolean;

    @IsOptional()
    @IsIn(['price_asc', 'price_desc'])
    sort?: string;

    @IsOptional()
    @IsString()
    category?: string;

    @IsOptional()
    @IsString()
    brand?: string;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    rating?: number;

    @IsOptional()
    @IsString()
    excludeId?: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    limit?: number;
}

export class SimiliarsDto{
    @IsString()
    category : string;

    @IsString()
    brand : string;

    @IsString()
    excludeId : string

}
