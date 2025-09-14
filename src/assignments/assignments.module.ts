import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Assignment } from './assignment.entity';
import { Submission } from '../submission/submission.entity';
import { AssignmentService } from './assignments.service';
import { AssignmentController } from './assignments.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Assignment, Submission])],
    providers: [AssignmentService],
    controllers: [AssignmentController],
    exports: [AssignmentService],
})
export class AssignmentsModule {}
