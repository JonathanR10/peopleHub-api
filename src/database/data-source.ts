import { config } from 'dotenv';
import { DataSource } from 'typeorm';

config({ path: '.env.development' });

export default new DataSource({
  type: 'mssql',

  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  entities: ['src/**/*.entity.ts'],

  migrations: ['src/database/migrations/*.ts'],

  synchronize: false,
  logging: false,

  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
});
