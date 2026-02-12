import { useEffect, useState } from "react";
import { Button, Stack, TextField, FormControlLabel, Switch } from "@mui/material";
import type { CreateProjectDto, Project } from "../types";

export function ProjectForm(props: {
  initialValue?: Project | null;

  onCreate: (dto: CreateProjectDto) => void;
  onUpdate: (id: number, dto: Partial<CreateProjectDto>) => void;

  loading?: boolean;
  onCancelEdit: () => void;
}) {
  const [form, setForm] = useState<CreateProjectDto>({
    name: "",
    description: "",
    isactive: true,
  });

  // Когато кликнем Edit → попълваме form-а със стойностите на проекта
  useEffect(() => {
    if (props.initialValue) {
      setForm({
        name: props.initialValue.name,
        description: props.initialValue.description ?? "",
        isactive: props.initialValue.isactive,
      });
    } else {
      // Ако няма initialValue → reset към празна форма за create
      setForm({
        name: "",
        description: "",
        isactive: true,
      });
    }
  }, [props.initialValue]);

  const set = <K extends keyof CreateProjectDto>(key: K, value: CreateProjectDto[K]) =>
    setForm((s) => ({ ...s, [key]: value }));

  const isEdit = Boolean(props.initialValue);

  // Минимална валидация (бекендът ти има MinLength + Matches)
  const isValid = form.name.trim().length >= 3;

  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
      <TextField
        label="Project name"
        value={form.name}
        onChange={(e) => set("name", e.target.value)}
        fullWidth
      />

      <TextField
        label="Description"
        value={form.description ?? ""}
        onChange={(e) => set("description", e.target.value)}
        fullWidth
      />

      <FormControlLabel
        control={
          <Switch
            checked={form.isactive}
            onChange={(e) => set("isactive", e.target.checked)}
          />
        }
        label="Active"
      />

      {!isEdit ? (
        <Button
          variant="contained"
          disabled={!isValid || props.loading}
          onClick={() => props.onCreate(form)}
        >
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
          <Button
            variant="outlined"
            disabled={props.loading}
            onClick={props.onCancelEdit}
          >
            Cancel
          </Button>
        </>
      )}
    </Stack>
  );
}
