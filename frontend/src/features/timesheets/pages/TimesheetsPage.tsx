import { Box, Paper, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { timesheetsApi } from "../api";
import { usersApi } from "../../users/api";
import { projectsApi } from "../../projects/api";

import { TimesheetForm } from "../components/TimesheetForm";
import { TimesheetsList } from "../components/TimesheetsList";
import type { Timesheet } from "../types";

export function TimesheetsPage() {
  const qc = useQueryClient();

  // кой timesheet редактираме (null = create mode)
  const [editing, setEditing] = useState<Timesheet | null>(null);

  // 1) Зареждаме users/projects за dropdown-ите
  const usersQ = useQuery({ queryKey: ["users"], queryFn: usersApi.list });
  const projectsQ = useQuery({ queryKey: ["projects"], queryFn: projectsApi.list });

  // 2) Зареждаме timesheets list
  const timesheetsQ = useQuery({ queryKey: ["timesheets"], queryFn: timesheetsApi.list });

  // CREATE
  const createM = useMutation({
    mutationFn: timesheetsApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["timesheets"] }),
    onError: (err: any) => {
      alert(JSON.stringify(err?.response?.data ?? err, null, 2));
    },
  });

  // UPDATE
  const updateM = useMutation({
    mutationFn: ({ id, dto }: { id: number; dto: any }) => timesheetsApi.update(id, dto),
    onSuccess: () => {
      setEditing(null);
      qc.invalidateQueries({ queryKey: ["timesheets"] });
    },
    onError: (err: any) => {
      alert(JSON.stringify(err?.response?.data ?? err, null, 2));
    },
  });

  // DELETE
  const deleteM = useMutation({
    mutationFn: timesheetsApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["timesheets"] }),
    onError: (err: any) => {
      alert(JSON.stringify(err?.response?.data ?? err, null, 2));
    },
  });

  const users = usersQ.data ?? [];
  const projects = projectsQ.data ?? [];
  const rows = timesheetsQ.data ?? [];

  const loadingForm = usersQ.isLoading || projectsQ.isLoading || createM.isPending || updateM.isPending;

  return (
    <Box sx={{ display: "grid", gap: 2 }}>
      <Typography variant="h5">Timesheets</Typography>

      <Paper sx={{ p: 2 }}>
        {(usersQ.isError || projectsQ.isError) && (
          <Typography color="error">
            Error loading users/projects (check backend).
          </Typography>
        )}

        <TimesheetForm
          users={users}
          projects={projects}
          initialValue={editing}
          onCreate={(dto) => createM.mutate(dto)}
          onUpdate={(id, dto) => updateM.mutate({ id, dto })}
          onCancelEdit={() => setEditing(null)}
          loading={loadingForm}
        />
      </Paper>

      <Paper sx={{ p: 2 }}>
        {timesheetsQ.isLoading && <Typography>Loading...</Typography>}
        {timesheetsQ.isError && <Typography color="error">Error loading timesheets</Typography>}

        {timesheetsQ.data && (
          <TimesheetsList
            rows={rows}
            onEdit={(t) => setEditing(t)}
            onDelete={(id) => deleteM.mutate(id)}
            deleting={deleteM.isPending}
          />
        )}
      </Paper>
    </Box>
  );
}
