import { useEffect, useState } from "react";
import { Button, MenuItem, Stack, TextField } from "@mui/material";

import type { User } from "../../users/types";
import type { Project } from "../../projects/types";
import type { CreateTimesheetDto, Timesheet, TimesheetType } from "../types";

const types: TimesheetType[] = ["work", "leave", "sick"];

export function TimesheetForm(props: {
  // списъци за dropdown-ите (идват от TimesheetsPage чрез queries)
  users: User[];
  projects: Project[];

  // ако има initialValue → edit режим; ако е null → create режим
  initialValue?: Timesheet | null;

  onCreate: (dto: CreateTimesheetDto) => void;
  onUpdate: (id: number, dto: Partial<CreateTimesheetDto>) => void;

  loading?: boolean;
  onCancelEdit: () => void;
}) {
  // Локален state за полетата на формата
  const [form, setForm] = useState<CreateTimesheetDto>({
    userId: 0, // 0 = "не е избран" (ще го валидираме)
    projectId: undefined,
    startDate: new Date().toISOString().slice(0, 10),
    endDate: new Date().toISOString().slice(0, 10),
    type: "work",
    hours: 8,
  });

  // Когато кликнем Edit: попълваме формата със стойностите от timesheet-а
  useEffect(() => {
    if (props.initialValue) {
      setForm({
        userId: props.initialValue.user?.id ?? 0,
        projectId: props.initialValue.project?.id ?? undefined,
        startDate: props.initialValue.startDate,
        endDate: props.initialValue.endDate,
        type: props.initialValue.type,
        hours: props.initialValue.hours ?? 8,
      });
    } else {
      // reset към create режим
      setForm((s) => ({
        userId: 0,
        projectId: undefined,
        startDate: s.startDate, // оставяме днешна дата
        endDate: s.endDate,
        type: "work",
        hours: 8,
      }));
    }
  }, [props.initialValue]);

  // helper за удобно set-ване на полета
  const set = <K extends keyof CreateTimesheetDto>(key: K, value: CreateTimesheetDto[K]) =>
    setForm((s) => ({ ...s, [key]: value }));

  const isEdit = Boolean(props.initialValue);

  // Минимална валидция:
  // - userId трябва да е избран
  // - startDate/endDate да не са празни
  // - hours да е число > 0
  const isValid =
    form.userId > 0 &&
    Boolean(form.startDate) &&
    Boolean(form.endDate) &&
    typeof form.hours === "number" &&
    form.hours > 0;

  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
      {/* USER dropdown */}
      <TextField
        select
        label="User"
        value={form.userId || ""}
        onChange={(e) => set("userId", Number(e.target.value))}
        sx={{ minWidth: 220 }}
      >
        <MenuItem value="" disabled>
          Select user
        </MenuItem>
        {props.users.map((u) => (
          <MenuItem key={u.id} value={u.id}>
            {u.fullName}
          </MenuItem>
        ))}
      </TextField>

      {/* PROJECT dropdown (optional) */}
      <TextField
        select
        label="Project (optional)"
        value={form.projectId ?? ""}
        onChange={(e) => {
          const v = e.target.value;
          // "" означава "no project" → projectId = undefined
          set("projectId", v === "" ? undefined : Number(v));
        }}
        sx={{ minWidth: 220 }}
      >
        <MenuItem value="">(none)</MenuItem>
        {props.projects.map((p) => (
          <MenuItem key={p.id} value={p.id}>
            {p.name}
          </MenuItem>
        ))}
      </TextField>

      {/* Дати */}
      <TextField
        type="date"
        label="Start"
        value={form.startDate}
        onChange={(e) => set("startDate", e.target.value)}
        InputLabelProps={{ shrink: true }}
      />

      <TextField
        type="date"
        label="End"
        value={form.endDate}
        onChange={(e) => set("endDate", e.target.value)}
        InputLabelProps={{ shrink: true }}
      />

      {/* Type */}
      <TextField
        select
        label="Type"
        value={form.type}
        onChange={(e) => set("type", e.target.value as TimesheetType)}
        sx={{ minWidth: 140 }}
      >
        {types.map((t) => (
          <MenuItem key={t} value={t}>
            {t}
          </MenuItem>
        ))}
      </TextField>

      {/* Hours */}
      <TextField
        type="number"
        label="Hours per Day"
        value={form.hours ?? 8}
        onChange={(e) => set("hours", Number(e.target.value))}
        sx={{ width: 120 }}
        inputProps={{ min: 0, step: 0.5 }}
      />

      {/* Бутони: create или edit */}
      {!isEdit ? (
        <Button variant="contained" disabled={!isValid || props.loading} onClick={() => props.onCreate(form)}>
          Add
        </Button>
      ) : (
        <>
          <Button
            variant="contained"
            disabled={!isValid || props.loading}
            onClick={() => props.onUpdate(props.initialValue!.id, form)}
          >
            Save
          </Button>
          <Button variant="outlined" disabled={props.loading} onClick={props.onCancelEdit}>
            Cancel
          </Button>
        </>
      )}
    </Stack>
  );
}
