// app/not-found.js
import Link from "next/link";
export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center px-4 text-center">
      <div>
        <p className="text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-2 text-2xl font-bold">Page not found</h1>
        <p className="mt-2 opacity-70">The page you are looking for does not exist.</p>
        <Link href="/" className="btn btn-primary mt-6">Back to Home</Link>
      </div>
    </section>
  );
}