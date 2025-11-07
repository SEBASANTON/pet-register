import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PetRepository } from 'src/repositories/pet.repository';
import { CreatePetDto } from './dto/create.pet.dto';
import { UpdatePetDto } from './dto/update.pet.dto';
import { UserService } from '../users/users.service';
import { UserRole } from 'src/enum/user.role.enum';

@Injectable()
export class PetsService {
  constructor(
    private readonly petRepository: PetRepository,
    private readonly userService: UserService,
) {}

  async create(createPetDto: CreatePetDto, userId: number) {
    const user = await this.userService.findOne(userId)
    if(!user) throw new NotFoundException('User not found');
    return this.petRepository.create({ ...createPetDto, owner: { ...user } });
  }

  async findAll(user: { id: number; role: string }) {
    if (user.role === 'ADMIN') return this.petRepository.findAll();
    return this.petRepository.findByOwner(user.id);
  }

  async update(id: number, updatePetDto: UpdatePetDto, user: { id: number; role: string }) {
    const pet = await this.petRepository.findOne(id);

    if (!pet) throw new NotFoundException('Pet not found');

    if (user.role === UserRole.CLIENT && pet.owner.id !== user.id) 
      throw new ForbiddenException('You cannot update a pet you do not own');

    await this.petRepository.update(id, updatePetDto);
    return { message: 'Pet updated successfully'};
  }

  async remove(id: number, user: { id: number; role: string }) {
    const pet = await this.petRepository.findOne(id);
    if (!pet) throw new NotFoundException('Pet not found');

    if (user.role === 'CLIENT' && pet.owner.id !== user.id)
      throw new ForbiddenException('You cannot delete a pet you do not own');

    await this.petRepository.remove(id);
    return { message: 'Pet deleted successfully'};
  }
}