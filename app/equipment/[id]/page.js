// app/equipment/[id]/page.js
import RoleGuard from "@/components/common/RoleGuard";
import EquipmentDetails from "@/components/equipment/EquipmentDetails";

// Private page: RoleGuard sends logged-out users to login. The API call lives inside
// EquipmentDetails, so it only runs after the guard lets the user in (we need the token).
export default function EquipmentDetailsPage() {
  return (
    <RoleGuard>
      <EquipmentDetails />
    </RoleGuard>
  );
}