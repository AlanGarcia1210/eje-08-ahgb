import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEntrenadorDto } from './dto/create-entrenador.dto';
import { UpdateEntrenadorDto } from './dto/update-entrenador.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Entrenador } from './entities/entrenador.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EntrenadorService {
  
  constructor(
    @InjectRepository(Entrenador) 
    private readonly repoEntrenador: Repository<Entrenador>
  ) {}
  async removeAll(): Promise<void> {
    
    await this.repoEntrenador.query('TRUNCATE TABLE entrenadores');
  }

  async create(createEntrenadorDto: CreateEntrenadorDto): Promise<Entrenador> {
    const entrenador = this.repoEntrenador.create(createEntrenadorDto);
    return await this.repoEntrenador.save(entrenador);
  }

  async findAll(): Promise<Entrenador[]> {
    return await this.repoEntrenador.find();
  }

  async findOne(id: number): Promise<Entrenador | null> {
    const entrenador = await this.repoEntrenador.findOneBy({ id });
    if (!entrenador) {
      throw new NotFoundException(`Jugador con ID ${id} no encontrado`);
    }
    return entrenador;
  }

  async update(id: number, updateEntrenadorDto: UpdateEntrenadorDto): Promise<Entrenador | null> {
    // Primero verificamos que exista
    await this.findOne(id); 
    
    await this.repoEntrenador.update(id, updateEntrenadorDto);
    return await this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    
    await this.findOne(id); 
    await this.repoEntrenador.delete(id);
  }
}