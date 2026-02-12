import { Min } from 'class-validator';
import { UserRole } from '../entities/user.entity';
import { IsEmail, IsNotEmpty, IsString, MinLength, IsEnum, IsOptional, Matches} from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Name must be a string' })
  @IsNotEmpty({ message: 'Name is required' })
  @MinLength(2, { message: 'Name must be at least 2 characters long' })
  fullName: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/, { message: 'Password must contain at least one letter and one number' })
  password: string;

  @IsEmail({}, { message: 'Invalid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @IsString()
  @IsOptional() // Сменяме @IsNotEmpty с @IsOptional
  position?: string;
  @IsEnum(UserRole, { message: 'Invalid rule' })
  role: UserRole;

}