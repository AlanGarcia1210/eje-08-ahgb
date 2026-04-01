import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { JugadoresService } from './jugadores.service';
import { CreateJugadoreDto } from './dto/create-jugadore.dto';
import { UpdateJugadoreDto } from './dto/update-jugadore.dto';

@Controller('jugadores')
export class JugadoresController {
  constructor(private readonly jugadoresService: JugadoresService) { }

  @Delete('clear-all')
  async removeAll() {
    return await this.jugadoresService.removeAll();
  }

  @Post()
  async create(@Body() createJugadoreDto: CreateJugadoreDto) {
    return await this.jugadoresService.create(createJugadoreDto);
  }

  @Get()
  async findAll() {
    return await this.jugadoresService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.jugadoresService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateJugadoreDto: UpdateJugadoreDto) {
    return await this.jugadoresService.update(+id, updateJugadoreDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.jugadoresService.remove(+id);
  }
}
