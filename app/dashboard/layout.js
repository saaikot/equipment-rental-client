// app/dashboard/layout.js
import RoleGuard from "@/components/common/RoleGuard";

// Every page under /dashboard needs a logged-in user. The sidebar is added in the dashboard stage.
export default function DashboardLayout({ children }) {
  return (
    <RoleGuard>
      <div className="mx-auto max-w-7xl px-4 py-8">{children}</div>
    </RoleGuard>
  );
}