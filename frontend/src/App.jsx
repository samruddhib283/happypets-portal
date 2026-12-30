import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";

// Temporary Phase 3A shell so we can test login/logout right away
function TempDashboard({ title }) {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md border border-slate-200 p-8 text-center">
        <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 mb-3">
          {user.role}
        </span>
        <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
        <p className="text-sm text-slate-600 mt-2">
          Signed in as <span className="font-semibold">{user.fullName}</span> (
          {user.email})
        </p>
        <p className="text-xs text-slate-400 mt-1">
          User ID: {user.userId} · Temporary Phase 3A shell
        </p>
        <button
          onClick={logout}
          className="mt-6 w-full rounded-lg bg-slate-800 py-2.5 text-sm font-semibold text-white hover:bg-slate-900 transition"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={<TempDashboard title="Admin Dashboard" />}
          />
          <Route
            path="/caretaker"
            element={<TempDashboard title="Caretaker Dashboard" />}
          />
          <Route
            path="/owner"
            element={<TempDashboard title="Owner Dashboard" />}
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
