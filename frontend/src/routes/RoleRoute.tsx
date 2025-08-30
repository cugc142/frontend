import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@auth/useAuth";

export default function RoleRoute({ role }: { role: "coordinador" | "tecnico" }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.rol !== role) return <Navigate to="/" replace />;
  return <Outlet />;
}
