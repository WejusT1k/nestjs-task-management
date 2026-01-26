import { dbConfig } from './typeorm';
import { registerAs } from '@nestjs/config';

export default registerAs('db', () => dbConfig);
