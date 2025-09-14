import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './course.entity';
import { Enrollment } from './enrollment.entity';
import { CourseService } from './courses.service';
import { CourseController } from './courses.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Course, Enrollment])],
    providers: [CourseService],
    controllers: [CourseController],
    exports: [CourseService],
})
export class CourseModule {}
