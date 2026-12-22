import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
    Req,
    UseGuards,
} from '@nestjs/common';

import { CreateAddressDto, UpdateAddressDto } from './dto/dtos.js';
import { AddressService } from './address.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { AuthenticatedRequest } from '../auth/types/types.js';

@UseGuards(JwtAuthGuard)
@Controller('address')
export class AddressController {
    constructor(private readonly addressService: AddressService) {}

    @Get()
    async getAddresses(@Req() req: AuthenticatedRequest) {
        const user_id = req.user.sub;
        return this.addressService.getAddresses(user_id);
    }

    @Post()
    async addAddress(
        @Body() address: CreateAddressDto,
        @Req() req: AuthenticatedRequest,
    ) {
        const user_id = req.user.sub;
        return this.addressService.addAddress(user_id, address);
    }

    // UPDATE
    @Patch(':id')
    async updateAddress(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() address: UpdateAddressDto,
        @Req() req: AuthenticatedRequest,
    ) {
        const user_id = req.user.sub;
        return this.addressService.updateAddress(user_id, id, address);
    }

    // DELETE
    @Delete(':id')
    async deleteAddress(
        @Param('id', ParseUUIDPipe) id: string,
        @Req() req: AuthenticatedRequest,
    ) {
        const user_id = req.user.sub;
        return this.addressService.deleteAddress(user_id, id);
    }
}
