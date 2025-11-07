import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/entities/user.entity';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) { }

  async create(data: Partial<User>): Promise<User> {
    const user = this.repository.create(data);
    return this.repository.save(user);
  }

  findAll(): Promise<User[]> {
    return this.repository.find({ relations: ['posts'] });
  }

  findOne(id: number): Promise<User | null> {
    return this.repository.findOne({ where: { id }});
  }

  async update(id: number, data: Partial<User>): Promise<User> {
    const user = await this.repository.findOne({ where: { id } })
    if (!user) {
      throw new NotFoundException('User not found');
    }
    await this.repository.update(id, data);
    return user
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.repository.findOne({ where: { email } });
  }
}
