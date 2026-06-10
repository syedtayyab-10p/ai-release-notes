import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './projects/entities/project.entity';
import { ReleaseNote } from './release-notes/entities/release-note.entity';
import { ReleaseNotesModule } from './release-notes/release-notes.module'; // 1. Imported ReleaseNotesModule
import { ProjectsModule } from './projects/projects.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [Project, ReleaseNote],
        synchronize: true,
      }),
    }),
    ReleaseNotesModule, // 2. Registered ReleaseNotesModule here
    ProjectsModule,
  ],
  providers: [], // Cleaned up GeminiService from here to prevent injection bugs
})
export class AppModule {}
