import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { User } from '../../entities/user.entity';
import { CreateUserDto } from './dto/create.user.dto';
import { UpdateUserDto } from './dto/update.user.dto';
import { UserRepository } from 'src/repositories/user.repository';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async create(data: CreateUserDto) {
    const existing = await this.userRepository.findByEmail(data.email);
      if (existing)
        throw new BadRequestException('Email already exists');

    return this.userRepository.create(data);
  }

  async createNew(data: User) {
    const existing = await this.userRepository.findByEmail(data.email);
    
    if (existing)
      throw new BadRequestException('Email already exists');

    return this.userRepository.create(data);
  }

  findAll() {
    return this.userRepository.findAll();
  }

  async findOne(id: number) {
    const user = await this.userRepository.findOne(id);
    if (!user) throw new NotFoundException(`User with id ${id} not found`);
    return user;
  }

  async update(id: number, data: UpdateUserDto) {
    const existingUser = await this.findOne(id);
    if (!existingUser) throw new NotFoundException('User not found');

    return this.userRepository.update(id, data);
  }


  async remove(id: number) {
    const user = await this.findOne(id);
    await this.userRepository.remove(id);
    return { message: `User ${user.id} deleted successfully` };
  }

  async findByEmail(email:string){
    const user = await this.userRepository.findByEmail(email);
    return user
  }

}
