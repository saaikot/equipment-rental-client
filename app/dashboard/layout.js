// app/dashboard/layout.js
import RoleGuard from "@/components/common/RoleGuard";
import DashboardShell from "@/components/dashboard/DashboardShell";

// Every page under /dashboard needs a logged-in user.
// RoleGuard waits for the session first, so reloading a dashboard page never sends you to login.
export default function DashboardLayout({ children }) {
  return (
    <RoleGuard>
      <DashboardShell>{children}</DashboardShell>
    </RoleGuard>
  );
}