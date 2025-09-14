import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Assignment } from '../assignments/assignment.entity';
import { User } from '../user/user.entity';

@Entity('submissions')
export class Submission {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Assignment, (assignment) => assignment.submissions, { onDelete: 'CASCADE' })
    assignment: Assignment;

    @ManyToOne(() => User, (user) => user.submissions, { onDelete: 'CASCADE' })
    student: User;

    @Column({ nullable: true })
    fileUrl: string;

    @Column({ nullable: true })
    grade: number;

}
