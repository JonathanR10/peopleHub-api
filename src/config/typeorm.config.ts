import { registerAs } from '@nestjs/config';
import { Environment } from './environment';

export default registerAs('typeorm', () => ({
  type: 'mssql',

  host: Environment.DB_HOST,
  port: Number(Environment.DB_PORT),
  username: Environment.DB_USERNAME,
  password: Environment.DB_PASSWORD,
  database: Environment.DB_DATABASE,

  autoLoadEntities: true,
  synchronize: false,
  logging: false,

  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
}));
