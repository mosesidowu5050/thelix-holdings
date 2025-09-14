import { Controller, Get, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService) {}

    // View assignments for a course
    @Get('course/:courseId/assignments')
    getAssignments(@Param('courseId', ParseIntPipe) courseId: number) {
        return this.studentService.getAssignments(courseId);
    }

    // Submit an assignment
    @Post('assignments/:assignmentId/submit')
    submitAssignment(
        @Param('assignmentId', ParseIntPipe) assignmentId: number,
        @Body('studentId', ParseIntPipe) studentId: number,
        @Body('fileUrl') fileUrl: string,
    ) {
        return this.studentService.submitAssignment(studentId, assignmentId, fileUrl);
    }

    // View student’s submissions
    @Get(':studentId/submissions')
    getMySubmissions(@Param('studentId', ParseIntPipe) studentId: number) {
        return this.studentService.getMySubmissions(studentId);
    }
}
