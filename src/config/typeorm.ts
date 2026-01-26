import { DataSource, DataSourceOptions } from 'typeorm';

export const dbConfig = {
  database: 'task-management',
  type: 'postgres' as const,
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  synchronize: true,
  entities: [__dirname + '../**/*.entity{.ts,.js}'],
  migrations: [__dirname + '../migrations/**/*{.ts,.js}'],
  migrationsTableName: 'migrations',
  autoLoadEntities: true,
};
console.log(__dirname);

// export default registerAs('db', () => dbConfig);
const connectionSource = new DataSource(dbConfig as DataSourceOptions);
export default connectionSource;
