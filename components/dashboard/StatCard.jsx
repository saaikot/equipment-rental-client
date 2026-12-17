// components/dashboard/StatCard.jsx
// One number card for the Overview pages (total equipment, earnings and so on).
export default function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-base-300 bg-base-100 p-5 shadow-sm">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-xl text-primary">
        <Icon />
      </span>
      <div className="min-w-0">
        <p className="text-sm opacity-70">{label}</p>
        <p className="truncate text-2xl font-extrabold">{value}</p>
      </div>
    </div>
  );
}