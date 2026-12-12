// components/common/RoleGuard.jsx
"use client";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import Loader from "./Loader";

// Wrap any private page with this.
// roles = ["owner"] -> only owners. No roles -> any logged-in user.
export default function RoleGuard({ roles, children }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  const allowed = !roles || roles.includes(session?.user?.role);

  useEffect(() => {
    // IMPORTANT: wait until the session is loaded.
    // Without this check, a page reload looks like "logged out" and redirects to login.
    if (isPending) return;

    if (!session) router.replace(`/login?next=${pathname}`);
    else if (!allowed) router.replace("/dashboard"); // wrong role -> send to own dashboard
  }, [isPending, session, allowed, router, pathname]);

  if (isPending || !session || !allowed) return <Loader />;
  return children;
}