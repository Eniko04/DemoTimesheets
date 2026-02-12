import { Box, Button, Stack, Typography } from "@mui/material";
import type { Project } from "../types";

export function ProjectsList(props: {
  rows: Project[];
  onEdit: (p: Project) => void;
  onDelete: (id: number) => void;
  deleting?: boolean;
}) {
  if (!props.rows.length) {
    return <Typography variant="body2">No projects yet.</Typography>;
  }

  return (
    <Stack spacing={1}>
      {props.rows.map((p) => (
        <Stack
          key={p.id}
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Box>
            <Typography fontWeight={700}>
              {p.name} {p.isactive ? "" : "(inactive)"}
            </Typography>
            <Typography variant="body2">{p.description ?? "-"}</Typography>
          </Box>

          <Stack direction="row" spacing={1}>
            <Button variant="outlined" onClick={() => props.onEdit(p)}>
              Edit
            </Button>
            <Button
              color="error"
              disabled={props.deleting}
              onClick={() => props.onDelete(p.id)}
            >
              Delete
            </Button>
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
