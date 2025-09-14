import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InstructorService } from './instructor.service';
import { InstructorController } from './instructor.controller';
import { Course } from '../courses/course.entity';
import { Assignment } from '../assignments/assignment.entity';
import { Submission } from '../submission/submission.entity';
import { UsersModule } from '../user/users.module';

@Module({
    imports: [TypeOrmModule.forFeature([Course, Assignment, Submission]), UsersModule],
    providers: [InstructorService],
    controllers: [InstructorController],
})
export class InstructorModule {}
