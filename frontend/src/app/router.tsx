import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";

import LoginPage from "../features/auth/pages/LoginPage";
import ProtectedRoute from "./ProtectedRoute.tsx";

import { UsersPage } from "../features/users/pages/UsersPage";
import { ProjectsPage } from "../features/projects/pages/ProjectsPage";
import { TimesheetsPage } from "../features/timesheets/pages/TimesheetsPage";

export const router = createBrowserRouter([
  // ✅ Главната страница да е Login
  { path: "/", element: <LoginPage /> },

  // ✅ Защитената част (след логин)
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/timesheets", element: <TimesheetsPage /> },
      { path: "/users", element: <UsersPage /> },
      { path: "/projects", element: <ProjectsPage /> },
    ],
  },
]);
