import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assignment } from '../assignments/assignment.entity';
import { Submission } from '../submission/submission.entity';
import { User } from '../user/user.entity';

@Injectable()
export class StudentService {
    constructor(
        @InjectRepository(Assignment)
        private assignmentRepo: Repository<Assignment>,

        @InjectRepository(Submission)
        private submissionRepo: Repository<Submission>,
    ) {}

    // View assignments for a course
    async getAssignments(courseId: number): Promise<Assignment[]> {
        return this.assignmentRepo.find({
            where: { course: { id: courseId } },
            relations: ['course'],
        });
    }

    // Submit an assignment
    async submitAssignment(studentId: number, assignmentId: number, fileUrl: string): Promise<Submission> {
        const assignment = await this.assignmentRepo.findOne({ where: { id: assignmentId } });
        if (!assignment) throw new NotFoundException('Assignment not found');

        const submission = this.submissionRepo.create({
            student: { id: studentId } as User,
            assignment,
            fileUrl,
        });

        return this.submissionRepo.save(submission);
    }

    // View all submissions for a student
    async getMySubmissions(studentId: number): Promise<Submission[]> {
        return this.submissionRepo.find({
            where: { student: { id: studentId } },
            relations: ['assignment', 'assignment.course'],
        });
    }
}
