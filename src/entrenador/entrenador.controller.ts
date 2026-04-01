import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EntrenadorService } from './entrenador.service';
import { CreateEntrenadorDto } from './dto/create-entrenador.dto';
import { UpdateEntrenadorDto } from './dto/update-entrenador.dto';

@Controller('entrenadores')
export class EntrenadorController {
  constructor(private readonly entrenadorService: EntrenadorService) { }

  @Delete('clear-all')
  async removeAll() {
    return await this.entrenadorService.removeAll();
  }

  @Post()
  async create(@Body() createEntrenadorDto: CreateEntrenadorDto) {
    return await this.entrenadorService.create(createEntrenadorDto);
  }

  @Get()
  async findAll() {
    return await this.entrenadorService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.entrenadorService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateEntrenadorDto: UpdateEntrenadorDto) {
    return await this.entrenadorService.update(+id, updateEntrenadorDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.entrenadorService.remove(+id);
  }
}
