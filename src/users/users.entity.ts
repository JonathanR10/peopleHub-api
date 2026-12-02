import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  name: 'USERS',
  schema: 'dbo',
})
export class User {
  @PrimaryGeneratedColumn({
    name: 'Id',
    type: 'int',
  })
  id!: number;

  @Column({
    name: 'Name',
    type: 'nvarchar',
    length: 50,
  })
  name!: string;

  @Column({
    name: 'Email',
    type: 'nvarchar',
    length: 100,
    unique: true,
  })
  email!: string;

  @Column({
    name: 'Password',
    type: 'nvarchar',
    length: 255,
    select: false,
  })
  password!: string;

  @Column({
    name: 'IsActive',
    type: 'bit',
    default: true,
  })
  isActive!: boolean;

  @Column({
    name: 'CreatedAt',
    type: 'datetime2',
    default: () => 'SYSDATETIME()',
  })
  createdAt!: Date;
}
