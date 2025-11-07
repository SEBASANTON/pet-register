import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pet } from 'src/entities/pet.entity';

@Injectable()
export class PetRepository {
  constructor(
    @InjectRepository(Pet)
    private readonly repository: Repository<Pet>,
  ) {}

  create(data: Partial<Pet>) {
    const pet = this.repository.create(data);
    return this.repository.save(pet);
  }

  findAll() {
    return this.repository.find({ relations: ['owner'] });
  }

  findByOwner(ownerId: number) {
    return this.repository.find({ where: { owner: {id: ownerId} }});

  }

  findOne(id: number) {
    return this.repository.findOne({ where: { id }, relations: ['owner'] });
  }

  update(id: number, data: Partial<Pet>) {
    return this.repository.update(id, data);
  }

  remove(id: number) {
    return this.repository.delete(id);
  }
}
