// app/dashboard/owner/layout.js
import RoleGuard from "@/components/common/RoleGuard";

// Only owners can open the pages inside /dashboard/owner. Other roles go back to their own dashboard.
export default function OwnerLayout({ children }) {
  return <RoleGuard roles={["owner"]}>{children}</RoleGuard>;
}