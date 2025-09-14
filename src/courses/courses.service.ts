import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { Enrollment } from './enrollment.entity';

@Injectable()
export class CourseService {
    constructor(
        @InjectRepository(Course)
        private courseRepo: Repository<Course>,
        @InjectRepository(Enrollment)
        private enrollmentRepo: Repository<Enrollment>,
    ) {}

   getAllCourses() {
        return this.courseRepo.find({ relations: ['lecturer'] });
    }

    getCourseById(id: number) {
        return this.courseRepo.findOne({ where: { id }, relations: ['lecturer'] });
    }

    async getEnrolledCourses(studentId: number) {
        const enrollments = await this.enrollmentRepo.find({
            where: { student: { id: studentId }, status: 'approved' },
            relations: ['course', 'course.lecturer'],
        });

        return enrollments.map(e => e.course);
    }
}
