import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Project } from '../../projects/entities/project.entity';

export enum TimesheetType {
  WORK = 'work',
  LEAVE = 'leave',
  SICK = 'sick',
}

@Entity('timesheets')
export class Timesheet {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  startDate: string; // Начало на периода

  @Column({ type: 'date' })
  endDate: string;   // Край на периода

  @Column({ type: 'float', default: 8 })
  hours: number;

  @Column({
    type: 'enum',
    enum: TimesheetType,
    default: TimesheetType.WORK,
  })
  type: TimesheetType;

  @ManyToOne(() => User, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  user: User;

  @ManyToOne(() => Project, (project) => project.timesheets, {
  nullable: true,        // позволяваме timesheet да е без project
  onDelete: 'SET NULL',  // ако проектът се изтрие → projectId става NULL
  })
  project: Project | null;
}
 