import { Controller, Get, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
// @ts-ignore
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { UserRole } from '../user/user.entity';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminController {
    constructor(private adminService: AdminService) {}

    @Get('users')
    getAllUsers() {
        return this.adminService.getAllUsers();
    }

    @Put('users/:id/role')
    updateUserRole(@Param('id') userId: number, @Body() body: { role: string }) {
        return this.adminService.updateUserRole(userId, body.role);
    }

    @Delete('users/:id')
    deleteUser(@Param('id') userId: number) {
        return this.adminService.deleteUser(userId);
    }
    
    @Get('courses')
    getAllCourses() {
        return this.adminService.getAllCourses();
    }

    @Put('enrollments/:id')
    updateEnrollmentStatus(@Param('id') enrollmentId: number, @Body() body: { status: 'approved' | 'rejected' }) {
        return this.adminService.updateEnrollmentStatus(enrollmentId, body.status);
    }

    @Put('courses/:id/assign-lecturer')
    assignLecturer(@Param('id') courseId: number, @Body() body: { lecturerId: number }) {
        return this.adminService.assignLecturer(courseId, body.lecturerId);
    }
}
