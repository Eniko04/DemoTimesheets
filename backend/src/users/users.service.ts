import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User, UserRole } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  /**
   * Helper: намира user по email (ще го ползваме и в AuthService за login)
   */
  findByEmail(email: string) {
    return this.usersRepository.findOneBy({ email });
  }

  /**
   * CREATE user
   * - проверява дали email вече съществува
   * - хешира паролата (bcrypt)
   * - записва в базата
   */
  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.findByEmail(createUserDto.email);
    if (existingUser) {
      // 409 Conflict е най-точния статус за "вече съществува"
      throw new ConflictException('User with this email already exists');
    }

    // Хеширане на паролата
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    // Създаваме entity (не записва още)
    const newUser = this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });

    // Save прави INSERT
    return await this.usersRepository.save(newUser);
  }

  /**
   * READ all
   */
  async findAll() {
    return await this.usersRepository.find();
  }

  /**
   * READ one
   */
  async findOne(id: number) {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`User #${id} not found`);
    }
    return user;
  }

  /**
   * UPDATE user
   * - preload прави merge на стария user + updateUserDto
   * - ако има password в update DTO → хешираме преди save
   */
  async update(id: number, updateUserDto: UpdateUserDto) {
    // Ако updateUserDto съдържа email, е добре да проверим дали не се дублира
    if (updateUserDto.email) {
      const existing = await this.findByEmail(updateUserDto.email);
      if (existing && existing.id !== id) {
        throw new ConflictException('User with this email already exists');
      }
    }

    // Ако има нова парола → хешираме я
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    const user = await this.usersRepository.preload({
      id,
      ...updateUserDto,
    });

    if (!user) {
      throw new NotFoundException(`User #${id} not found`);
    }

    return await this.usersRepository.save(user);
  }

  

  /**
   * DELETE user
   * - delete() прави директен SQL DELETE
   * - ако няма такъв id → 404
   *
   * NOTE: Ако user има timesheets и FK е RESTRICT, ще върне DB error.
   * Ти вече направи onDelete: 'SET NULL', така че трябва да е ок.
   */
  async remove(id: number) {
    const res = await this.usersRepository.delete(id);

    if (!res.affected) {
      throw new NotFoundException(`User #${id} not found`);
    }

    return { deleted: true };
  }

  /**
   * Seed/test user
   * - трябва да има email + password, защото:
   *   1) email е unique и required
   *   2) password вече е required
   */
  async createTestUser() {
    const email = 'eniz.test@example.com';

    const existing = await this.findByEmail(email);
    if (existing) return existing;

    const hashedPassword = await bcrypt.hash('Test1234', 10);

    const newUser = this.usersRepository.create({
      fullName: 'Eniz Ali',
      email,
      position: 'Intern Dev',
      role: UserRole.DEVELOPER,
      password: hashedPassword,
    });

    return await this.usersRepository.save(newUser);
  }
}
