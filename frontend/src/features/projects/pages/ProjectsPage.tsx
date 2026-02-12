import { Box, Paper, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { projectsApi } from "../api";
import { ProjectForm } from "../components/ProjectForm";
import { ProjectsList } from "../components/ProjectsList";
import type { Project } from "../types";

export function ProjectsPage() {
  const qc = useQueryClient();
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // GET /projects
  const projectsQ = useQuery({
    queryKey: ["projects"],
    queryFn: projectsApi.list,
  });

  // POST /projects
  const createM = useMutation({
    mutationFn: projectsApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
    onError: (err: any) => {
      // Ако class-validator върне 400, тук ще го видиш
      alert(JSON.stringify(err?.response?.data ?? err, null, 2));
    },
  });

  // PATCH /projects/:id
  const updateM = useMutation({
    mutationFn: ({ id, dto }: { id: number; dto: any }) => projectsApi.update(id, dto),
    onSuccess: () => {
      setEditingProject(null);
      qc.invalidateQueries({ queryKey: ["projects"] });
    },
    onError: (err: any) => {
      alert(JSON.stringify(err?.response?.data ?? err, null, 2));
    },
  });

  // DELETE /projects/:id
  const deleteM = useMutation({
    mutationFn: projectsApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
    onError: (err: any) => {
      // Ако project е вързан към timesheets, преди това щеше да дава FK error.
      // Но ти вече направи SET NULL, така че вече би трябвало да се трие.
      const msg =
        err?.response?.data?.message ??
        "Cannot delete project (maybe referenced somewhere).";
      alert(typeof msg === "string" ? msg : JSON.stringify(msg, null, 2));
    },
  });

  return (
    <Box sx={{ display: "grid", gap: 2 }}>
      <Typography variant="h5">Projects</Typography>

      <Paper sx={{ p: 2 }}>
        <ProjectForm
          initialValue={editingProject}
          onCreate={(dto) => createM.mutate(dto)}
          onUpdate={(id, dto) => updateM.mutate({ id, dto })}
          onCancelEdit={() => setEditingProject(null)}
          loading={createM.isPending || updateM.isPending}
        />
      </Paper>

      <Paper sx={{ p: 2 }}>
        {projectsQ.isLoading && <Typography>Loading...</Typography>}
        {projectsQ.isError && <Typography color="error">Error loading projects</Typography>}

        {projectsQ.data && (
          <ProjectsList
            rows={projectsQ.data}
            onEdit={(p) => setEditingProject(p)}
            onDelete={(id) => deleteM.mutate(id)}
            deleting={deleteM.isPending}
          />
        )}
      </Paper>
    </Box>
  );
}
