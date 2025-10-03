import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FilmModule } from './film/film.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [FilmModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
