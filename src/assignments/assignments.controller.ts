import { Controller, Post, Get, Param, Body, UseGuards, Req, Patch } from '@nestjs/common';
import { AssignmentService } from './assignments.service';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { UserRole } from '../user/user.entity';

@Controller('assignments')
export class AssignmentController {
    constructor(private assignmentService: AssignmentService) {}

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.INSTRUCTOR)
    @Post()
    createAssignment(@Body() dto) {
        return this.assignmentService.createAssignment(dto);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.STUDENT, UserRole.INSTRUCTOR)
    @Get('course/:courseId')
    getAssignments(@Param('courseId') courseId: number) {
        return this.assignmentService.getAssignmentsByCourse(courseId);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.STUDENT)
    @Post('submit')
    submitAssignment(@Body() dto, @Req() req) {
        return this.assignmentService.submitAssignment({
            ...dto,
            studentId: req.user.userId,
        });
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.INSTRUCTOR)
    @Patch('grade/:submissionId')
    gradeSubmission(@Param('submissionId') submissionId: number, @Body('grade') grade: number) {
        return this.assignmentService.gradeSubmission(submissionId, grade);
    }
}
