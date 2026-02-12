import { Box, Button, Stack, Typography } from "@mui/material";
import type { Timesheet } from "../types";

export function TimesheetsList(props: {
  rows: Timesheet[];
  onEdit: (t: Timesheet) => void;
  onDelete: (id: number) => void;
  deleting?: boolean;
}) {
  if (!props.rows.length) {
    return <Typography variant="body2">No timesheets yet.</Typography>;
  }

  return (
    <Stack spacing={1}>
      {props.rows.map((t) => (
        <Stack key={t.id} direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            {/* Важно: user/project може да са null */}
            <Typography fontWeight={700}>
              #{t.id} • {t.user?.fullName ?? "(deleted user)"} • {t.type} • {t.hours}h
            </Typography>
            <Typography variant="body2">
              {t.startDate} → {t.endDate} • Project: {t.project?.name ?? "(none)"}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1}>
            <Button variant="outlined" onClick={() => props.onEdit(t)}>
              Edit
            </Button>
            <Button color="error" disabled={props.deleting} onClick={() => props.onDelete(t.id)}>
              Delete
            </Button>
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
