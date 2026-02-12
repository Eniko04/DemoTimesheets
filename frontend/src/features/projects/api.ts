import { http } from "../../api/http";
import type { Project, CreateProjectDto, UpdateProjectDto } from "./types";

export const projectsApi = {
  // GET /projects
  list: async (): Promise<Project[]> => {
    const res = await http.get<Project[]>("/projects");
    return res.data;
  },

  // POST /projects
  create: async (dto: CreateProjectDto): Promise<Project> => {
    const res = await http.post<Project>("/projects", dto);
    return res.data;
  },

  // PATCH /projects/:id
  update: async (id: number, dto: UpdateProjectDto): Promise<Project> => {
    const res = await http.patch<Project>(`/projects/${id}`, dto);
    return res.data;
  },

  // DELETE /projects/:id
  remove: async (id: number): Promise<void> => {
    await http.delete(`/projects/${id}`);
  },
};
