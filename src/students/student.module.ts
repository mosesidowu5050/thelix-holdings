import { Module } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Enrollment } from '../courses/enrollment.entity';
import { Assignment } from '../assignments/assignment.entity';
import { UsersModule } from '../user/users.module';

@Module({
    imports: [TypeOrmModule.forFeature([Enrollment, Assignment]), UsersModule],
    providers: [StudentService],
    controllers: [StudentController],
})
export class StudentModule {}
