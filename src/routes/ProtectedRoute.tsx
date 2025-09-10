import { useAuth } from "@/providers/AuthProviders";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const { user } = useAuth();

  if (!user) {
    // Agar user login nahi hai to login page pe bhej do
    return <Navigate to="/login" replace />;
  }

  return <Outlet />; // Agar login hai to nested routes dikhte rahenge
}
