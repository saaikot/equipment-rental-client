// app/dashboard/admin/layout.js
import RoleGuard from "@/components/common/RoleGuard";

// Only admins can open the pages inside /dashboard/admin. Other roles go back to their own dashboard.
export default function AdminLayout({ children }) {
  return <RoleGuard roles={["admin"]}>{children}</RoleGuard>;
}