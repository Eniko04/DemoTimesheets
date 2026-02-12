// Взимаме типовете на User и Project от другите features.
// Важно: path е "../users/types", защото папките са siblings.
import type { User } from "../users/types";
import type { Project } from "../projects/types";

// Това трябва да съвпада с enum-а в бекенда:
// export enum TimesheetType { WORK='work', LEAVE='leave', SICK='sick' }
export type TimesheetType = "work" | "leave" | "sick";

// Как изглежда Timesheet записа, който бекендът връща (findAll() с relations)
export interface Timesheet {
  id: number;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  hours: number;
  type: TimesheetType;

  // След твоето SET NULL, тези връзки може да станат null
  user: User | null;
  project: Project | null;
}

// Какво пращаме към POST /timesheets
// NOTE: userId ще го изискваме във фронта (за да не стане NaN в бекенда)
export interface CreateTimesheetDto {
  userId: number;
  projectId?: number;
  startDate: string;
  endDate: string;
  type: TimesheetType;
  hours?: number;
}

// За PATCH /timesheets/:id (пращаме само променени полета)
export type UpdateTimesheetDto = Partial<CreateTimesheetDto>;
