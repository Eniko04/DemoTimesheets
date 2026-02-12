import { http } from "../../api/http";
import type { CreateUserDto, UpdateUserDto, User } from "./types";

export const usersApi = {
  list: async () => {
    const res = await http.get<User[]>("/users");
    return res.data;
  },

  create: async (dto: CreateUserDto) => {
    const res = await http.post<User>("/users", dto);
    return res.data;
  },

  update: async (id: number, dto: UpdateUserDto) => {
    // ако password е празен стринг → не го пращаме към бекенда
    const payload: UpdateUserDto = { ...dto };
    if (!payload.password) delete payload.password;

    const res = await http.patch<User>(`/users/${id}`, payload);
    return res.data;
  },

  remove: async (id: number) => {
    await http.delete(`/users/${id}`);
  },
};
