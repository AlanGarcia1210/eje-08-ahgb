import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateJugadoreDto } from './dto/create-jugadore.dto';
import { UpdateJugadoreDto } from './dto/update-jugadore.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Jugadore } from './entities/jugadore.entity';
import { Repository } from 'typeorm';

@Injectable()
export class JugadoresService {
  
  constructor(
    @InjectRepository(Jugadore) 
    private readonly repoJugador: Repository<Jugadore>
  ) {}
  async removeAll(): Promise<void> {
   
    await this.repoJugador.query('TRUNCATE TABLE jugadores');
  }

  async create(createJugadoreDto: CreateJugadoreDto): Promise<Jugadore> {
    const jugador = this.repoJugador.create(createJugadoreDto);
    return await this.repoJugador.save(jugador);
  }

  async findAll(): Promise<Jugadore[]> {
    return await this.repoJugador.find();
  }

  async findOne(id: number): Promise<Jugadore | null> {
    const jugador = await this.repoJugador.findOneBy({ id });
    if (!jugador) {
      throw new NotFoundException(`Jugador con ID ${id} no encontrado`);
    }
    return jugador;
  }

  async update(id: number, updateJugadoreDto: UpdateJugadoreDto): Promise<Jugadore | null> {
    // Primero verificamos que exista
    await this.findOne(id); 
    
    await this.repoJugador.update(id, updateJugadoreDto);
    return await this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    
    await this.findOne(id); 
    await this.repoJugador.delete(id);
  }
}