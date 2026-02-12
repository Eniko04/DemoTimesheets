export type UserRole = "SUPER_ADMIN" | "ADMIN" | "DEVELOPER" | "HR";

export type User = {
  id: number;
  fullName: string;
  email: string;
  position: string;
  role: UserRole;
};

export type CreateUserInput = {
  fullName: string;
  email: string;
  position: string;
  role: UserRole;
  password: string; // ✅ при create го искаме
};

export type UpdateUserInput = Partial<Omit<CreateUserInput, "password">> & {
  password?: string; // ✅ при edit е optional
};

export type CreateUserDto = {
  fullName: string;
  email: string;
  position?: string;
  role: UserRole;
  password: string; // ✅ важно
};

export type UpdateUserDto = {
  fullName?: string;
  email?: string;
  position?: string;
  role?: UserRole;
  password?: string; // ✅ optional при edit
};

