import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { User } from '../user/user.entity';
import { Course } from '../courses/course.entity';
import { Enrollment } from '../courses/enrollment.entity';

@Module({
    imports: [TypeOrmModule.forFeature([User, Course, Enrollment])],
    providers: [AdminService],
    controllers: [AdminController],
})
export class AdminModule {}
