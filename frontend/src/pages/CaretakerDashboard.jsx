import { useAuth } from "../context/AuthContext";

const CARDS = [
  {
    id: "check-ins",
    title: "Today's Check-Ins",
    description: "See pets scheduled to arrive or check out today and confirm room readiness.",
  },
  {
    id: "checklist",
    title: "Daily Care Checklist",
    description: "Track walks, grooming, playtime, and room sanitization tasks.",
  },
  {
    id: "notes",
    title: "Feeding / Medicine Notes",
    description: "Log meal times, medications, and quick updates for pet owners.",
  },
];

export default function CaretakerDashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome back, {user.fullName}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Stay on top of today&apos;s arrivals, care routines, and pet notes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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