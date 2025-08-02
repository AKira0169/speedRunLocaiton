import { config } from 'dotenv';
import { Location } from './src/location/entities/location.entity';
import { Tag } from './src/location/entities/tag.entity';
import { DataSource } from 'typeorm';

config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  migrations: ['src/migrations/**'],
  entities: [Tag, Location],
});
