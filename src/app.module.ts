import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from './user/user.entity';
import { Course } from './courses/course.entity';
import { Assignment } from './assignments/assignment.entity';
import { Submission } from './submission/submission.entity';
import { UsersModule } from './user/users.module';
import { CourseModule } from './courses/courses.module';
import { AssignmentsModule } from './assignments/assignments.module';
import { SubmissionsModule } from './submission/submission.module';
import { InstructorModule } from './instructors/instructor.module';
import { AuthModule } from './auth/auth.module';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),

        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: 'postgres',
                host: configService.get<string>('DB_HOST'),
                port: configService.get<number>('DB_PORT'),
                username: configService.get<string>('DB_USER'),
                password: configService.get<string>('DB_PASS'),
                database: configService.get<string>('DB_NAME'),
                entities: [User, Course, Assignment, Submission],
                synchronize: true, 
            }),
        }),
        UsersModule,
        CourseModule,
        AssignmentsModule,
        SubmissionsModule,
        AuthModule,
        InstructorModule,
    ],
})
export class AppModule {}
