import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Stack,
  TextField,
  MenuItem,
  InputAdornment,
  IconButton,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import type { User, UserRole, CreateUserInput, UpdateUserInput } from "../types";

type Props = {
  /**
   * Ако е подаден user → form-а е в EDIT режим и полетата се попълват.
   * Ако е null/undefined → form-а е в CREATE режим.
   */
  initialValue?: User | null;

  /** CREATE: пращаме full dto (включително password) */
  onCreate: (dto: CreateUserInput) => void;

  /** UPDATE: пращаме id + dto (password е optional) */
  onUpdate: (id: number, dto: UpdateUserInput) => void;

  /** Бутон Cancel при edit */
  onCancelEdit: () => void;

  /** Disable-ване на бутони докато има заявка */
  loading?: boolean;
};

const roles: UserRole[] = ["SUPER_ADMIN", "ADMIN", "DEVELOPER", "HR"];

export default function UserForm({
  initialValue,
  onCreate,
  onUpdate,
  onCancelEdit,
  loading,
}: Props) {
  // ✅ edit режим ако има id
  const isEdit = useMemo(() => Boolean(initialValue?.id), [initialValue]);

  // ✅ form state (контролирани полета)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");
  const [role, setRole] = useState<UserRole>("DEVELOPER");

  // ✅ password state
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  /**
   * Когато натиснеш "Edit" на някой user,
   * initialValue се сменя → ние трябва да напълним полетата наново.
   */
  useEffect(() => {
    setFullName(initialValue?.fullName ?? "");
    setEmail(initialValue?.email ?? "");
    setPosition(initialValue?.position ?? "");
    setRole((initialValue?.role as UserRole) ?? "DEVELOPER");

    // password НЕ го попълваме при edit (не знаем стария) → стои празно
    setPassword("");
    setShowPass(false);
  }, [initialValue]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!isEdit) {
      // ✅ CREATE: password е задължителен
      const dto: CreateUserInput = {
        fullName,
        email,
        position,
        role,
        password,
      };
      onCreate(dto);
      return;
    }

    // ✅ UPDATE: password е optional
    // Ако user не е наличен (за всеки случай), не правим нищо.
    if (!initialValue?.id) return;

    const dto: UpdateUserInput = {
      fullName,
      email,
      position,
      role,
      // ако е празно → бекенд/clientside ще го игнорират
      password: password || undefined,
    };

    onUpdate(initialValue.id, dto);
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          label="Full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <TextField
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <TextField
          label="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <TextField
          select
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value as UserRole)}
        >
          {roles.map((r) => (
            <MenuItem key={r} value={r}>
              {r}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label={isEdit ? "New password (optional)" : "Password"}
          type={showPass ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required={!isEdit}
          helperText={
            isEdit
              ? "Leave empty to keep the current password."
              : "Use at least 6 characters."
          }
          inputProps={{ minLength: 6 }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPass((s) => !s)}
                  edge="end"
                >
                  {showPass ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Stack direction="row" spacing={1}>
          <Button type="submit" variant="contained" disabled={loading}>
            {isEdit ? "Save changes" : "Create user"}
          </Button>

          {isEdit && (
            <Button
              type="button"
              variant="outlined"
              onClick={onCancelEdit}
              disabled={loading}
            >
              Cancel
            </Button>
          )}
        </Stack>
      </Stack>
    </form>
  );
}
