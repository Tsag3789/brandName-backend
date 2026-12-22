import { IsEnum, IsOptional, IsString } from "class-validator";

export enum OrderStatus {
    PENDING = "PENDING",
    CANCELLED = "CANCELLED",
    DELIVERED = "DELIVERED",
}

export class OrdersDto {
    @IsOptional()
    @IsString()
    query?: string;

    @IsOptional()
    @IsEnum(OrderStatus)
    status?: OrderStatus;
}