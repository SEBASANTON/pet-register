import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, ParseIntPipe, Req } from '@nestjs/common';
import { PetsService } from './pets.service';
import { CreatePetDto } from './dto/create.pet.dto';
import { UpdatePetDto } from './dto/update.pet.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { Request } from 'express';

@Controller('pets')
@UseGuards(JwtAuthGuard)
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  @Post()
  create(@Body() createPetDto: CreatePetDto, @Req() req: Request) {
    const user = req['user'];
    return this.petsService.create(createPetDto, user.id);
  }

  @Get()
  findAll(@Req() req: Request) {
    const user = req['user'];
    return this.petsService.findAll(user);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updatePetDto: UpdatePetDto, @Req() req: Request) {
    const user = req['user'];
    return this.petsService.update(id, updatePetDto, user);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    const user = req['user'];
    return this.petsService.remove(id, user);
  }
}
