// app/equipment/page.js
import { Suspense } from "react";
import AllEquipment from "@/components/equipment/AllEquipment";
import Loader from "@/components/common/Loader";

// useSearchParams (used inside AllEquipment) must be wrapped in Suspense, or the Vercel build fails
export default function EquipmentPage() {
  return (
    <Suspense fallback={<Loader />}>
      <AllEquipment />
    </Suspense>
  );
}