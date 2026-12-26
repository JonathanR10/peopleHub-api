import { Repository } from 'typeorm';
import { User } from './entities/users.entity';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDTO } from './DTO/createUser.dto';
import { UpdateUserDto } from './DTO/updateUser.dto';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async getAllUsers(): Promise<User[]> {
    return await this.usersRepository.find();
  }

  async getUserById(id: string): Promise<User | null> {
    return await this.usersRepository.findOne({ where: { id } });
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return await this.usersRepository.findOne({ where: { email } });
  }

  async addUser(newUserData: CreateUserDTO): Promise<User> {
    const { email } = newUserData;
    const foundUser = await this.getUserByEmail(email);
    if (foundUser) {
      throw new BadRequestException(
        `El email ${email} ya se encuentra registrado`,
      );
    }
    return this.usersRepository.save(newUserData);
  }

  async updateUser(id: string, newUserData: UpdateUserDto) {
    const foundUser = await this.getUserById(id);
    if (!foundUser) {
      throw new NotFoundException(`No se encontro usuario con id = ${id}`);
    }
    const mergedUser = this.usersRepository.merge(foundUser, newUserData);
    const savedUser = await this.usersRepository.save(mergedUser);
    return savedUser;
  }

  async deleteUserById(id: string) {
    const foundUser = await this.getUserById(id);
    if (!foundUser) {
      throw new NotFoundException(
        `No se encontró al usuario con el id = ${id}`,
      );
    }
    foundUser.isActive = false;
    await this.usersRepository.save(foundUser);
    return `Usuario con Id= ${id} fue dado de baja`;
  }
}
