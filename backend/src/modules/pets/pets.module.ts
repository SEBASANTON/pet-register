import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PetsService } from './pets.service';
import { PetsController } from './pets.controller';
import { Pet } from 'src/entities/pet.entity';
import { PetRepository } from 'src/repositories/pet.repository';
import { UsersModule } from '../users/users.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [UsersModule, AuthModule, TypeOrmModule.forFeature([Pet])],
  controllers: [PetsController],
  providers: [PetsService, PetRepository],
})
export class PetsModule { }
