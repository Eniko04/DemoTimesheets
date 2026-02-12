import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Timesheet } from './entities/timesheet.entity';

@Injectable()
export class TimesheetsService {
  constructor(
    @InjectRepository(Timesheet)
    private timesheetRepository: Repository<Timesheet>,
  ) {}

  findAll() {
    return this.timesheetRepository.find({
      relations: ['user', 'project'],
      order: { startDate: 'DESC' }
    });
  }

  async create(dto: any) {
    const userId = dto.user?.id || dto.userId;
    const projectId = dto.project?.id || dto.projectId;

    const newEntry = this.timesheetRepository.create({
      user: { id: Number(userId) } as any,
      project: projectId ? { id: Number(projectId) } as any : null,
      startDate: dto.startDate,
      endDate: dto.endDate,
      type: dto.type,
      hours: dto.hours || 8,
    });

    return await this.timesheetRepository.save(newEntry);
  }

  async remove(id: number) {
    return await this.timesheetRepository.delete(id);
  }

  // ТУК Е КОРЕКЦИЯТА:
  async update(id: number, dto: any) {
    const userId = dto.user?.id || dto.userId;
    const projectId = dto.project?.id || dto.projectId;

    // Използваме preload върху timesheetRepository
    const updatedTimesheet = await this.timesheetRepository.preload({
      id: Number(id),
      ...dto, // разпръскваме startDate, endDate, hours, type
      // Оправяме връзките ръчно
      user: userId ? ({ id: Number(userId) } as any) : undefined,
      project: projectId !== undefined ? (projectId ? ({ id: Number(projectId) } as any) : null) : undefined,
    });

    if (!updatedTimesheet) {
      throw new Error(`Запис в графика с ID ${id} не беше намерен!`);
    }

    return await this.timesheetRepository.save(updatedTimesheet);
  }
}