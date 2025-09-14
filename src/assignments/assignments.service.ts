import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assignment } from './assignment.entity';
import { Submission } from '../submission/submission.entity';

@Injectable()
export class AssignmentService {
    constructor(
        @InjectRepository(Assignment)
        private assignmentsRepo: Repository<Assignment>,
        @InjectRepository(Submission)
        private submissionsRepo: Repository<Submission>,
    ) {}

    async createAssignment(dto: { title: string; description: string; dueDate: Date; courseId: number; instructorId: number }) {
        const assignment = this.assignmentsRepo.create(dto);
        return this.assignmentsRepo.save(assignment);
    }

    async getAssignmentsByCourse(courseId: number) {
        return this.assignmentsRepo.find({
            where: { courseId },
            relations: ['submissions'],
        });
    }

    async submitAssignment(dto: { assignmentId: number; studentId: number; fileUrl: string }) {
        const submission = this.submissionsRepo.create(dto);
        return this.submissionsRepo.save(submission);
    }

    async gradeSubmission(submissionId: number, grade: number) {
        const submission = await this.submissionsRepo.findOne({ where: { id: submissionId } });
        if (!submission) throw new Error('Submission not found');

        submission.grade = grade;
        return this.submissionsRepo.save(submission);
    }
}
