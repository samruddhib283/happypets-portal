import { useAuth } from "../context/AuthContext";

const CARDS = [
  {
    id: "stays",
    title: "Active Stays",
    description: "Monitor all currently boarded pets and upcoming reservations.",
  },
  {
    id: "rooms",
    title: "Available Rooms",
    description: "View real-time room occupancy, capacity, and suite types.",
  },
  {
    id: "revenue",
    title: "Revenue",
    description: "Track daily and monthly booking revenue and pending invoices.",
  },
  {
    id: "caretakers",
    title: "Manage Rooms / Caretakers",
    description: "Add or update room listings, pricing, and caretaker assignments.",
  },
];

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome back, {user.fullName}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Overview of HappyPets operations, rooms, staff, and revenue.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {CARDS.map((card) => (
          <div
            key={card.id}
            id={card.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
          >
            <h2 className="text-lg font-semibold text-slate-800">
              {card.title}
            </h2>
            <p className="text-sm text-slate-500 mt-1.5">{card.description}</p>
            <span className="inline-block mt-4 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              Coming in Phases 4–6
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}