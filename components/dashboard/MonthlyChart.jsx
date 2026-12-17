// components/dashboard/MonthlyChart.jsx
// A bar chart for monthly numbers. Owner uses dataKey="earnings", admin will use dataKey="bookings".
"use client";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function MonthlyChart({ data = [], dataKey, title }) {
  // Turn { year: 2026, month: 12, earnings: 750 } into { name: "Dec 2026", value: 750 }
  const rows = data.map((d) => ({ name: `${MONTHS[d.month - 1]} ${d.year}`, value: d[dataKey] }));

  return (
    <div className="rounded-xl border border-base-300 bg-base-100 p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-bold">{title}</h2>

      {rows.length === 0 ? (
        <p className="py-10 text-center text-sm opacity-70">No data yet.</p>
      ) : (
        // The chart needs a parent with a fixed height
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}