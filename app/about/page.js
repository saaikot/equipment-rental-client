// app/about/page.js
import Link from "next/link";
import SectionTitle from "@/components/common/SectionTitle";
import { BRAND } from "@/lib/constants";

const points = [
  { title: "Our mission", text: "Make professional equipment affordable for everyone by connecting owners with people who need it." },
  { title: "For owners", text: "List idle equipment, set your own price and earn money every time it is rented." },
  { title: "For customers", text: "Find the right equipment nearby, book the dates you need and pay securely online." },
];

export default function About() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <SectionTitle title={`About ${BRAND}`} subtitle="A simple, secure marketplace for renting equipment." />

      <div className="grid gap-6 md:grid-cols-3">
        {points.map((p) => (
          <div key={p.title} className="rounded-xl border border-base-300 bg-base-100 p-6 shadow-sm">
            <h3 className="mb-2 text-lg font-bold">{p.title}</h3>
            <p className="text-sm opacity-70">{p.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/equipment" className="btn btn-primary">Browse Equipment</Link>
      </div>
    </section>
  );
}