// app/layout.js
import { Poppins } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BRAND } from "@/lib/constants";

// One font for the whole site (keeps headings and text consistent)
const font = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-main" });

export const metadata = {
  title: `${BRAND} | Equipment Rental Platform`,
  description: "Rent construction, photography, vehicle, farm and event equipment from verified owners.",
};

// Runs before the page is painted, so the saved theme applies with no white flash
const themeScript = `
  try {
    var t = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={font.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-base-100 text-base-content">
        <Navbar />
        {/* The main section changes with the route (dynamic content) */}
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
        <Toaster position="top-right" />
      </body>
    </html>
  );
}