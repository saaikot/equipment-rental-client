// components/layout/Navbar.jsx
"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession, signOut } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { BRAND } from "@/lib/constants";
import SafeImage from "@/components/common/SafeImage";
import ThemeToggle from "./ThemeToggle";

// Links that everyone sees
const links = [
  { href: "/", label: "Home" },
  { href: "/equipment", label: "All Equipment" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/#how-it-works", label: "How It Works" },
];

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    clearToken(); // forget the old JWT
    toast.success("Logged out");
    router.push("/");
  };

  // Active link gets the brand color
  const linkClass = (href) =>
    `font-medium ${pathname === href ? "text-primary" : ""}`;

  const navItems = links.map((l) => (
    <li key={l.href}>
      <Link href={l.href} className={linkClass(l.href)}>
        {l.label}
      </Link>
    </li>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/90 backdrop-blur">
      <div className="navbar mx-auto max-w-7xl px-4">
        {/* Left: mobile menu + logo + website name */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden" aria-label="Open menu">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h8" />
              </svg>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content z-10 mt-3 w-56 rounded-box bg-base-100 p-2 shadow">
              {navItems}
            </ul>
          </div>
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-content">R</span>
            <span>{BRAND}</span>
          </Link>
        </div>

        {/* Center: desktop links */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1">{navItems}</ul>
        </div>

        {/* Right: theme + auth area */}
        <div className="navbar-end gap-2">
          <ThemeToggle />

          {isPending ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : session ? (
            // Logged in: avatar dropdown with Dashboard, Profile and Logout
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                <SafeImage
                  src={session.user.image}
                  alt={session.user.name}
                  fallback="https://placehold.co/80x80?text=U"
                  className="h-10 w-10 rounded-full object-cover"
                />
              </div>
              <ul tabIndex={0} className="menu menu-sm dropdown-content z-10 mt-3 w-56 rounded-box bg-base-100 p-2 shadow">
                <li className="menu-title">
                  <span>{session.user.name}</span>
                </li>
                <li>
                  <Link href="/dashboard">Dashboard</Link>
                </li>
                <li>
                  <Link href="/dashboard/profile">Profile</Link>
                </li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </ul>
            </div>
          ) : (
            // Logged out: Login and Register
            <>
              <Link href="/login" className="btn btn-ghost">Login</Link>
              <Link href="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}