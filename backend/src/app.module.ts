import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // Библиотеката за работа с базата
import { ConfigModule, ConfigService } from '@nestjs/config'; // За четене на .env
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ProjectsModule } from './projects/projects.module';
import { User } from "./users/entities/user.entity";  
import { Project } from "./projects/entities/project.entity";
import { TimesheetsModule } from './timesheets/timesheets.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // 1. ConfigModule.forRoot зарежда твоя .env файл, за да скрием паролите [cite: 147]
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '../.env', // Гледаме един левел нагоре за .env
    }),

    // 2. TypeOrmModule.forRootAsync прави връзката с PostgreSQL в Docker
     TypeOrmModule.forRootAsync({
     imports: [ConfigModule],
     inject: [ConfigService],
     useFactory: (config: ConfigService) => ({
     type: 'postgres',
     host: 'localhost',
    // Четем DB_PORT от .env (5433)
    port: config.get<number>('DB_PORT'), 
    username: config.get<string>('POSTGRES_USER'),
    password: config.get<string>('POSTGRES_PASSWORD'),
    database: config.get<string>('POSTGRES_DB'),
    autoLoadEntities: true,
    synchronize: true, // Това ТРЯБВА да създаде таблиците
    logging: true,     // ТОВА ще ни покаже SQL заявките в терминала
  }),
}),

    // 3. Тук казваме на AppModule да използва нашите два нови модула
    UsersModule, 
    ProjectsModule, TimesheetsModule, AuthModule
  ], 
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}