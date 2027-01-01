import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ROLE_LINKS = {
  OWNER: [
    { label: "Dashboard", to: "/owner" },
    { label: "My Pets", to: "/owner#pets" },
    { label: "Bookings", to: "/owner#bookings" },
    { label: "Invoices", to: "/owner#invoices" },
  ],
  CARETAKER: [
    { label: "Dashboard", to: "/caretaker" },
    { label: "Check-Ins", to: "/caretaker#check-ins" },
    { label: "Care Checklist", to: "/caretaker#checklist" },
    { label: "Notes", to: "/caretaker#notes" },
  ],
  ADMIN: [
    { label: "Dashboard", to: "/admin" },
    { label: "Active Stays", to: "/admin#stays" },
    { label: "Rooms", to: "/admin#rooms" },
    { label: "Caretakers", to: "/admin#caretakers" },
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const links = ROLE_LINKS[user.role] || [];
  const homePath =
    user.role === "ADMIN"
      ? "/admin"
      : user.role === "CARETAKER"
        ? "/caretaker"
        : "/owner";

  return (
    <header className="sticky top-0 z-10 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link to={homePath} className="text-lg font-bold text-teal-700 tracking-tight">
            HappyPets
          </Link>

          <nav className="hidden sm:flex items-center gap-5">
            {links.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`text-sm font-medium transition ${
                    isActive
                      ? "text-teal-700"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-slate-800 leading-tight">
              {user.fullName}
            </p>
            <span className="inline-block rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-700">
              {user.role}
            </span>
          </div>

          <button
            onClick={logout}
            className="rounded-lg bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-900 transition"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
}
