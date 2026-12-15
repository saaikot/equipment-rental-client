// components/dashboard/DashboardShell.jsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { dashboardLinks } from "@/lib/dashboardLinks";
import SafeImage from "@/components/common/SafeImage";

export default function DashboardShell({ children }) {
  const { data: session } = useSession();
  const pathname = usePathname();

  const role = session?.user?.role || "customer";
  const links = dashboardLinks[role] || dashboardLinks.customer;

  // The link of the page we are on gets the brand color
  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    // Full width: no max-width box. On large screens: sidebar (16rem) + content.
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-[16rem_1fr]">
      {/* Sidebar (desktop only) */}
      <aside className="hidden border-r border-base-300 bg-base-100 lg:block">
        <div className="sticky top-16 p-4">
          {/* User profile section */}
          <div className="mb-6 flex items-center gap-3 rounded-xl bg-base-200 p-3">
            <SafeImage
              src={session?.user?.image}
              alt={session?.user?.name}
              fallback="https://placehold.co/80x80?text=U"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="truncate font-semibold">{session?.user?.name}</p>
              <span className="badge badge-primary badge-sm capitalize">{role}</span>
            </div>
          </div>

          <ul className="menu w-full gap-1 p-0">
            {links.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={isActive(href) ? "bg-primary font-semibold text-primary-content" : ""}
                >
                  <Icon /> {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* min-w-0 lets wide tables scroll inside their box instead of stretching the page */}
      <div className="min-w-0 bg-base-200/50 p-4 md:p-8">
        {/* Menu for phones and tablets: a row of buttons that scrolls sideways */}
        <nav className="mb-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`btn btn-sm shrink-0 ${isActive(href) ? "btn-primary" : "btn-outline"}`}
            >
              <Icon /> {label}
            </Link>
          ))}
        </nav>

        {children}
      </div>
    </div>
  );
}