// Project обектът, както идва от бекенда (Project entity)
export interface Project {
  id: number;
  name: string;
  description?: string;
  isactive: boolean;
}

// DTO за създаване: без id (DB го генерира)
export type CreateProjectDto = Omit<Project, "id">;

// DTO за update: частично (пращаш само променените полета)
export type UpdateProjectDto = Partial<CreateProjectDto>;
