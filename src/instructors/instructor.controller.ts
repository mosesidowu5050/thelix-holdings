import {
    Controller,
    Post,
    Get,
    Param,
    Body,
    ParseIntPipe,
    UseGuards,
    Request
} from '@nestjs/common';
import { InstructorService } from './instructor.service';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import {UserRole} from "../user/user.entity";

@Controller('instructor')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InstructorController {
    constructor(private readonly instructorService: InstructorService) {}

    //@UseGuards(JwtAuthGuard)
    @Post('courses')
    @Roles(<UserRole>'instructor')
    createCourse(@Request() req, @Body() body: { title: string; description: string; instructorId: number }) {
        return this.instructorService.createCourse(body);
    }

    @Post('course/:courseId/assignments')
    @Roles(<UserRole>'instructor')
    createAssignment(@Param('courseId', ParseIntPipe) courseId: number) {
        return this.instructorService.createAssignment(courseId);
    }

    @Get('assignments/:assignmentId/submissions')
    @Roles(<UserRole>'instructor')
    getSubmissions(@Param('assignmentId', ParseIntPipe) assignmentId: number) {
        return this.instructorService.getSubmissions(assignmentId);
    }

    @Post('submissions/:submissionId/grade')
    @Roles(<UserRole>'instructor')
    gradeSubmission(
        @Param('submissionId', ParseIntPipe) submissionId: number,
        @Body('grade') grade: number,
    ) {
        return this.instructorService.gradeSubmission(submissionId, grade);
    }
}
