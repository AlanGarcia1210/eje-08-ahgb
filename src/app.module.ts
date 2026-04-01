import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JugadoresModule } from './jugadores/jugadores.module';
import { EntrenadorModule } from './entrenador/entrenador.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'fifa',
      autoLoadEntities: true,
      synchronize: true,
    }),
    JugadoresModule,
    EntrenadorModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
