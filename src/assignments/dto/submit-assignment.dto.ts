import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { AssignmentTask } from './create-assignment.dto';
import {User} from "../../user/user.entity";

@Entity()
export class AssignmentSubmission {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => AssignmentTask, (task) => task.submissions, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'assignmentTaskId' })
    assignmentTask: AssignmentTask;

    @Column()
    assignmentTaskId: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'studentId' })
    student: User;

    @Column()
    studentId: number;

    @Column({ nullable: true })
    fileUrl: string;

    @Column({ nullable: true, type: 'text' })
    textSubmission: string;

    @Column({ nullable: true })
    grade: number;
}
