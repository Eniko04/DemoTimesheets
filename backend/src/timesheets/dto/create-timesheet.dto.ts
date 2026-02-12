import { IsNotEmpty, IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateTimesheetDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number;

  @IsOptional()
  projectId?: number;

  @IsString()
  @IsNotEmpty()
  startDate: string; // "2026-02-11"

  @IsString()
  @IsNotEmpty()
  endDate: string;   // "2026-02-15"

  @IsString()
  @IsNotEmpty()
  type: string;      // 'work', 'leave', 'sick'

  @IsOptional()
  @IsNumber()
  hours?: number;
}