import { Entity, PrimaryGeneratedColumn, ManyToOne, OneToMany, JoinColumn, Column } from 'typeorm';
import { Course } from '../courses/course.entity';
import { Submission } from '../submission/submission.entity';
import { User } from '../user/user.entity';

@Entity('assignments')
export class Assignment {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column({ nullable: true })
    description: string;

    @ManyToOne(() => Course, (course) => course.assignments, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'courseId' })
    course: Course;

    @Column()
    courseId: number;

    @ManyToOne(() => User, (user) => user.createdAssignments, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'instructorId' })
    instructor: User;

    @Column()
    instructorId: number;


    @OneToMany(() => Submission, (submission) => submission.assignment)
    submissions: Submission[];

}
