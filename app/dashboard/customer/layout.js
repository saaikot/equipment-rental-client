// app/dashboard/customer/layout.js
import RoleGuard from "@/components/common/RoleGuard";

// Only customers can open the pages inside /dashboard/customer. Other roles go back to their own dashboard.
export default function CustomerLayout({ children }) {
  return <RoleGuard roles={["customer"]}>{children}</RoleGuard>;
}