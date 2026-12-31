import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function getRoleHome(role) {
  if (role === "ADMIN") return "/admin";
  if (role === "CARETAKER") return "/caretaker";
  return "/owner";
}

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={getRoleHome(user.role)} replace />;
  }

  return children;
}