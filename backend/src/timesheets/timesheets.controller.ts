import { Controller, Get, Post, Body, Param, Delete, Patch} from '@nestjs/common';
import { TimesheetsService } from './timesheets.service';

@Controller('timesheets')
export class TimesheetsController {
  constructor(private readonly timesheetsService: TimesheetsService) {}

  @Get()
  findAll() {
    return this.timesheetsService.findAll();
  }

  @Post()
  create(@Body() data: any) {
    return this.timesheetsService.create(data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.timesheetsService.remove(+id);
  }

  @Patch(':id') // Използвай @Patch за обновяване
  update(@Param('id') id: string, @Body() data: any) {
    return this.timesheetsService.update(+id, data);
  }
}