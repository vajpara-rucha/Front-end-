import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const user = localStorage.getItem("frolicUser");

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}