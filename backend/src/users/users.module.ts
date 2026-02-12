import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm'; // За връзка с базата
import { User } from './entities/user.entity'; // Твоят модел


@Module({
  imports: [TypeOrmModule.forFeature([User])], // Казваме на NestJS, че искаме да използваме таблицата 'users'
  controllers: [UsersController],
  providers: [UsersService],

  exports: [UsersService], // Ако искаш да използваш UsersService в други модули, трябва да го експортираш
})
export class UsersModule {}
