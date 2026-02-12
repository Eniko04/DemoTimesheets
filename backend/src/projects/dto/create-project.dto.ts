import { IsNotEmpty, IsString, IsBoolean, IsOptional, MinLength, Matches } from 'class-validator';

export class CreateProjectDto {
  @IsString({ message: 'Project name must be a string' })
  @IsNotEmpty({ message: 'Project name is required' })
  @MinLength(3, { message: 'Project name must be at least 3 characters long' })
  
  @Matches(/.*[a-zA-Zа-яА-Я].*/, { 
    message: 'Project name must contain at least one letter and cannot be only numbers' 
  })
  name: string;

  @IsString({ message: 'Description must be a string' })
  @IsOptional()
  description?: string;

  @IsBoolean({ message: 'Status must be a boolean value (active/inactive)' })
  @IsOptional()
  isactive?: boolean;
}