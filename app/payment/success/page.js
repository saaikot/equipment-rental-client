// app/payment/success/page.js
import { Suspense } from "react";
import RoleGuard from "@/components/common/RoleGuard";
import Loader from "@/components/common/Loader";
import PaymentSuccess from "./PaymentSuccess";

// useSearchParams needs Suspense (same rule as the login page)
export default function SuccessPage() {
  return (
    <RoleGuard>
      <Suspense fallback={<Loader />}>
        <PaymentSuccess />
      </Suspense>
    </RoleGuard>
  );
}