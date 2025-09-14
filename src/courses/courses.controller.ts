import { Controller, Get, Param, UseGuards, Req, ParseIntPipe } from '@nestjs/common';
import { CourseService } from './courses.service';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { UserRole } from '../user/user.entity';

@Controller('courses')
export class CourseController {
    constructor(private readonly courseService: CourseService) {}

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.STUDENT)
    @Get('enrolled/me')
    getEnrolledCourses(@Req() req) {
        return this.courseService.getEnrolledCourses(req.user.userId);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.STUDENT, UserRole.ADMIN)
    @Get()
    getAllCourses() {
        return this.courseService.getAllCourses();
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.STUDENT, UserRole.ADMIN)
    @Get(':id')
    getCourseById(@Param('id', ParseIntPipe) id: number) {
        return this.courseService.getCourseById(id);
    }
}
