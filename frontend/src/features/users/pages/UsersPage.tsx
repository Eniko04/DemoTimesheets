import { Box, Paper, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { usersApi } from "../api";
import UserForm from "../components/UserForm";
import { UsersList } from "../components/UsersList";
import type { User, CreateUserDto, UpdateUserDto } from "../types";

export function UsersPage() {
  const qc = useQueryClient();

  // editingUser = null => create mode
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const usersQ = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: usersApi.list,
  });

  const createM = useMutation({
    mutationFn: (dto: CreateUserDto) => usersApi.create(dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
    onError: (err: any) => alert(JSON.stringify(err?.response?.data ?? err, null, 2)),
  });

  const updateM = useMutation({
    mutationFn: ({ id, dto }: { id: number; dto: UpdateUserDto }) => usersApi.update(id, dto),
    onSuccess: () => {
      setEditingUser(null);
      qc.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err: any) => alert(JSON.stringify(err?.response?.data ?? err, null, 2)),
  });

  const deleteM = useMutation({
    mutationFn: (id: number) => usersApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ??
        "Cannot delete user because he is referenced in timesheets. Delete timesheets first or enable SET NULL/CASCADE.";
      alert(typeof msg === "string" ? msg : JSON.stringify(msg, null, 2));
    },
  });

  return (
    <Box sx={{ display: "grid", gap: 2 }}>
      <Typography variant="h5">Users</Typography>

      <Paper sx={{ p: 2 }}>
        <UserForm
          initialValue={editingUser}
          onCreate={(dto: CreateUserDto) => createM.mutate(dto)}
          onUpdate={(id: number, dto: UpdateUserDto) => updateM.mutate({ id, dto })}
          onCancelEdit={() => setEditingUser(null)}
          loading={createM.isPending || updateM.isPending}
        />
      </Paper>

      <Paper sx={{ p: 2 }}>
        {usersQ.isLoading && <Typography>Loading...</Typography>}
        {usersQ.isError && <Typography color="error">Error loading users</Typography>}

        {usersQ.data && (
          <UsersList
            rows={usersQ.data}
            onEdit={(u) => setEditingUser(u)}
            onDelete={(id) => deleteM.mutate(id)}
            deleting={deleteM.isPending}
          />
        )}
      </Paper>
    </Box>
  );
}
