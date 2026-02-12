import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");

  // ако няма token → връщаме към login
  if (!token) return <Navigate to="/" replace />;

  return <>{children}</>;
}
