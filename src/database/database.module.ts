import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { config } from '../config'; // Asegúrate de que la ruta sea correcta

@Global() // Lo hacemos global para que no tengas que importarlo en cada módulo
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: config.database.host,
      port: config.database.port,
      username: config.database.username,
      password: config.database.password,
      database: config.database.name,
      entities: [__dirname + '/../**/*.entity{.ts,.js}'],
      synchronize: !config.isProd, // Sincroniza las tablas automáticamente (solo en dev)
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}