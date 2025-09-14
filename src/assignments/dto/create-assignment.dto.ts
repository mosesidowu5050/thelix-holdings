import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { AssignmentSubmission } from './submit-assignment.dto';
import {Course} from "../../courses/course.entity";

@Entity()
export class AssignmentTask {
  @PrimaryGeneratedColumn()
  id: number;

  //@ManyToOne(() => Course, (course) => course.tasks, { onDelete: 'CASCADE' })
  //course: Course;

  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'timestamp' })
  dueDate: Date;

  @OneToMany(() => AssignmentSubmission, (sub) => sub.assignmentTask)
  submissions: AssignmentSubmission[];
}
