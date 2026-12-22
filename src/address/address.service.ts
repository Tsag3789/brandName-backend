import { Injectable, NotFoundException } from '@nestjs/common';
import { AddressRepository } from './address.repository.js';
import { CreateAddressDto, UpdateAddressDto } from './dto/dtos.js';

@Injectable()
export class AddressService {
    constructor(private readonly addressRepository: AddressRepository) {}

    async getAddresses(user_id: string) {
        return this.addressRepository.getAddresses(user_id);
    }

    async addAddress(user_id: string, address: CreateAddressDto) {
        return this.addressRepository.addAddress(user_id, address);
    }

    // UPDATE
    async updateAddress(
        user_id: string,
        id: string,
        address: UpdateAddressDto,
    ) {
        const updatedAddress = await this.addressRepository.updateAddress(
            user_id,
            id,
            address,
        );

        if (!updatedAddress) {
            throw new NotFoundException('Address not found');
        }

        return updatedAddress;
    }

    // DELETE
    async deleteAddress(user_id: string, id: string) {
        const deletedAddress = await this.addressRepository.deleteAddress(
            user_id,
            id,
        );

        if (!deletedAddress) {
            throw new NotFoundException('Address not found');
        }

        return { message: 'Address deleted successfully' };
    }
}
