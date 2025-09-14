import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Assignment } from '../assignments/assignment.entity';
import { Submission } from '../submission/submission.entity';

export enum UserRole {
    STUDENT = 'student',
    INSTRUCTOR = 'instructor',
    ADMIN = 'admin',
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string;

    @Column()
    name: string;

    @Column()
    password: string;

    // assignments created by this user (when role = INSTRUCTOR)
    @OneToMany(() => Assignment, (assignment) => assignment.instructor)
    createdAssignments: Assignment[];

    // submissions made by this user (when role = STUDENT)
    @OneToMany(() => Submission, (submission) => submission.student)
    submissions: Submission[];

    @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.STUDENT,
    })
    role: UserRole;
}
