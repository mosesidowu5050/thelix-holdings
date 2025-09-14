import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from '../user/user.entity';
import { Assignment } from '../assignments/assignment.entity';

@Entity('courses')
export class Course {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    credits: number;

    @ManyToOne(() => User, { eager: true, onDelete: 'SET NULL' })
    @JoinColumn({ name: 'lecturerId' })
    lecturer: User;

    @Column({ nullable: true })
    syllabus: string;

    @OneToMany(() => Assignment, (assignment) => assignment.course)
    assignments: Assignment[];
    

}
