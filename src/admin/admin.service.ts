import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user/user.entity';
import { Course } from '../courses/course.entity';
import { Enrollment } from '../courses/enrollment.entity';

@Injectable()
export class AdminService {
    constructor(
        @InjectRepository(User)
        private usersRepo: Repository<User>,
        @InjectRepository(Course)
        private coursesRepo: Repository<Course>,
        @InjectRepository(Enrollment)
        private enrollmentsRepo: Repository<Enrollment>,
    ) {}

    async getAllUsers() {
        return this.usersRepo.find();
    }

    async updateUserRole(userId: number, role: string) {
        const user = await this.usersRepo.findOne({ where: { id: userId } });
        if (!user) throw new Error('User not found');

        user.role = role as any;
        return this.usersRepo.save(user);
    }

    async deleteUser(userId: number) {
        return this.usersRepo.delete(userId);
    }

    async getAllCourses() {
        return this.coursesRepo.find({ relations: ['lecturer'] });
    }

    async updateEnrollmentStatus(enrollmentId: number, status: 'approved' | 'rejected') {
        const enrollment = await this.enrollmentsRepo.findOne({ where: { id: enrollmentId } });
        if (!enrollment) throw new Error('Enrollment not found');

        enrollment.status = status;
        return this.enrollmentsRepo.save(enrollment);
    }

    async assignLecturer(courseId: number, lecturerId: number) {
        const course = await this.coursesRepo.findOne({ where: { id: courseId } });
        const lecturer = await this.usersRepo.findOne({ where: { id: lecturerId } });
        if (!course || !lecturer) throw new Error('Course or lecturer not found');

        course.lecturer = lecturer;
        return this.coursesRepo.save(course);
    }
}
