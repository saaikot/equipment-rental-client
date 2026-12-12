// components/layout/Footer.jsx
import Link from "next/link";
import { FaFacebookF, FaXTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import { BRAND } from "@/lib/constants";

// Social icons. The "X" logo (FaXTwitter) replaces the old Twitter bird as required.
const socials = [
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
  { icon: FaXTwitter, href: "https://x.com", label: "X" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-content">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-content">R</span>
            {BRAND}
          </Link>
          <p className="mt-4 max-w-xs text-sm opacity-80">
            Rent trusted equipment from verified owners. Simple booking, secure payment.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Quick Links</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/equipment">All Equipment</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/login">Login</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Follow Us</h3>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-primary"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs opacity-70">
        &copy; 2026 {BRAND}. All rights reserved.
      </div>
    </footer>
  );
}