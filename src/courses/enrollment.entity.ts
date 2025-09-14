import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from 'typeorm';
import { User } from '../user/user.entity';
import { Course } from './course.entity';

@Entity('enrollments')
export class Enrollment {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Course, { eager: true })
    course: Course;

    @ManyToOne(() => User, { eager: true })
    student: User;

    @Column({ default: 'pending' })
    status: 'pending' | 'approved' | 'rejected';
}
