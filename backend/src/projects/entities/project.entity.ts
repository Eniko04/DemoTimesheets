import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Timesheet } from '../../timesheets/entities/timesheet.entity';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true }) // Позволяваме да е празно в базата
  description: string;

  @Column({ default: true }) // По подразбиране е активен
  isactive: boolean;

  @OneToMany(() => Timesheet, (timesheet) => timesheet.project)
  timesheets: Timesheet[];
}