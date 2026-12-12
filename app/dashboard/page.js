// app/dashboard/page.js
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import Loader from "@/components/common/Loader";

// The first page inside /dashboard: it checks the role and sends the user to the right dashboard.
const home = {
  customer: "/dashboard/customer/my-rentals",
  owner: "/dashboard/owner/overview",
  admin: "/dashboard/admin/overview",
};

export default function DashboardIndex() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) router.replace(home[session.user.role] || home.customer);
  }, [session, router]);

  return <Loader />;
}