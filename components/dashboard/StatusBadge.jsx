// components/dashboard/StatusBadge.jsx
// One badge for every status in the dashboards (payment, booking and equipment status).
const colors = {
  paid: "badge-success",
  confirmed: "badge-success",
  completed: "badge-info",
  approved: "badge-success",
  pending: "badge-warning",
  unpaid: "badge-warning",
  rejected: "badge-error",
  cancelled: "badge-error",
};

export default function StatusBadge({ status }) {
  return <span className={`badge badge-sm capitalize ${colors[status] || "badge-ghost"}`}>{status || "-"}</span>;
}