import { Module } from '@nestjs/common';
import { EntrenadorService } from './entrenador.service';
import { EntrenadorController } from './entrenador.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Entrenador } from './entities/entrenador.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Entrenador])],
  controllers: [EntrenadorController],
  providers: [EntrenadorService],
})
export class EntrenadorModule {}
