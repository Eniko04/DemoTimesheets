import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimesheetsService } from './timesheets.service';
import { TimesheetsController } from './timesheets.controller';
import { Timesheet } from './entities/timesheet.entity'; // Провери този път!
import { Project } from 'src/projects/entities/project.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Timesheet]), Project], // ТОВА РЕГИСТРИРА ТАБЛИЦАТА
  controllers: [TimesheetsController],
  providers: [TimesheetsService],
})
export class TimesheetsModule {}