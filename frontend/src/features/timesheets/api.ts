import { http } from "../../api/http";
import type { Timesheet, CreateTimesheetDto, UpdateTimesheetDto } from "./types";

export const timesheetsApi = {
  // GET /timesheets
  list: async (): Promise<Timesheet[]> => {
    const res = await http.get<Timesheet[]>("/timesheets");
    return res.data;
  },

  // POST /timesheets
  create: async (dto: CreateTimesheetDto): Promise<Timesheet> => {
    const res = await http.post<Timesheet>("/timesheets", dto);
    return res.data;
  },

  // PATCH /timesheets/:id
  update: async (id: number, dto: UpdateTimesheetDto): Promise<Timesheet> => {
    const res = await http.patch<Timesheet>(`/timesheets/${id}`, dto);
    return res.data;
  },

  // DELETE /timesheets/:id
  remove: async (id: number): Promise<void> => {
    await http.delete(`/timesheets/${id}`);
  },
};
