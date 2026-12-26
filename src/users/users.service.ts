import { Injectable } from '@nestjs/common';
import { User } from './entities/users.entity';
import { CreateUserDTO } from './DTO/createUser.dto';
import { UsersRepository } from './users.repository';
import { UpdateUserDto } from './DTO/updateUser.dto';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async getAllUsers(): Promise<User[]> {
    return await this.usersRepository.getAllUsers();
  }

  async getUserById(id: string): Promise<User | null> {
    return await this.usersRepository.getUserById(id);
  }

  async addUser(newUserData: CreateUserDTO): Promise<User> {
    return await this.usersRepository.addUser(newUserData);
  }

  async updateUser(id: string, newUserData: UpdateUserDto) {
    return await this.usersRepository.updateUser(id, newUserData);
  }

  async deleteUser(id: string) {
    return await this.usersRepository.deleteUserById(id);
  }
}
/*


import { allUsers, User } from 'src/Utils/usersData';
import { CreateUserDTO } from './DTO/createUser.dto';
import { UpdateUserDto } from './DTO/updateUser.dto';


  private users: User[] = [...allUsers];

  getAllUsers(): User[] {
    return this.users;
  }

  getUserById(id: number): User | undefined {
    return this.users.find((us) => us.id === id);
  }

  addUser(user: CreateUserDTO) {
    const newUser: User = {
      id: this.users.length + 1,
      ...user,
    };
    return this.users.push(newUser);
  }

  updateUserById(id: number, newUserData: UpdateUserDto): User | undefined {
    const index = this.users.findIndex((user) => user.id === id);

    if (index === -1) {
      return undefined;
    }

    this.users[index] = {
      ...this.users[index],
      ...newUserData,
    };

    return this.users[index];
  }

  deleteUserById(id: number) {
    this.users = this.users.filter((us) => us.id !== id);
    return this.users;
  }
    */
