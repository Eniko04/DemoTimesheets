import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // 1. Внеси TypeORM
import { ProjectsService } from './projects.service';
import { ProjectsController } from './projects.controller';
import { Project } from './entities/project.entity'; // 2. Внеси Entity-то

@Module({
  // 3. Добави това тук, за да регистрираш Repository-то
  imports: [TypeOrmModule.forFeature([Project])], 
  controllers: [ProjectsController],
  providers: [ProjectsService],
  exports: [ProjectsService], // Полезно е да го имаме за по-късно
})
export class ProjectsModule {}