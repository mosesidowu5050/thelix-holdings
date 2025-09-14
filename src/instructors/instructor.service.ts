import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from '../courses/course.entity';
import { Assignment } from '../assignments/assignment.entity';
import { Submission } from '../submission/submission.entity';
import { UsersService } from '../user/users.service';

@Injectable()
export class InstructorService {
    constructor(
        @InjectRepository(Course) private courseRepository: Repository<Course>,
        @InjectRepository(Assignment) private assignmentRepository: Repository<Assignment>,
        @InjectRepository(Submission) private submissionRepository: Repository<Submission>,
        private readonly usersService: UsersService
    ) {}

    async createCourse(body: { title: string; description: string; instructorId: number }) {
        const instructor = await this.usersService.findById(body.instructorId);
        if (!instructor) throw new NotFoundException('Instructor not found');

        const course = this.courseRepository.create({
            title: body.title,
            syllabus: body.description,
            lecturer: instructor,
        });
        await this.courseRepository.save(course);
        return course;
    }

    async createAssignment(courseId: number) {
        const course = await this.courseRepository.findOne({ where: { id: courseId } });
        if (!course) throw new NotFoundException('Course not found');

        const assignment = this.assignmentRepository.create({ course });
        await this.assignmentRepository.save(assignment);
        return assignment;
    }

    async getSubmissions(assignmentId: number) {
        const assignment = await this.assignmentRepository.findOne({
            where: { id: assignmentId },
            relations: ['submissions', 'submissions.student'],
        });
        if (!assignment) throw new NotFoundException('Assignment not found');
        return assignment.submissions;
    }

    async gradeSubmission(submissionId: number, grade: number) {
        const submission = await this.submissionRepository.findOne({ where: { id: submissionId } });
        if (!submission) throw new NotFoundException('Submission not found');

        submission.grade = grade;
        await this.submissionRepository.save(submission);
        return submission;
    }
}
