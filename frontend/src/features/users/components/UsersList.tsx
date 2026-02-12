import { Box, Button, Stack, Typography } from "@mui/material";
import type { User } from "../types";

export function UsersList(props: {
  rows: User[];
  onDelete: (id: number) => void;
  onEdit: (user: User) => void;
  deleting?: boolean;
}) {
  if (!props.rows.length) return <Typography variant="body2">No users yet.</Typography>;

  return (
    <Stack spacing={1}>
      {props.rows.map((u) => (
        <Stack key={u.id} direction="row" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography fontWeight={700}>{u.fullName} ({u.role})</Typography>
            <Typography variant="body2">{u.email} • {u.position ?? "-"}</Typography>
          </Box>

          <Stack direction="row" spacing={1}>
            <Button variant="outlined" onClick={() => props.onEdit(u)}>
              Edit
            </Button>
            <Button color="error" disabled={props.deleting} onClick={() => props.onDelete(u.id)}>
              Delete
            </Button>
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
