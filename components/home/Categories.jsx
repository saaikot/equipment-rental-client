// components/home/Categories.jsx
"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaTractor, FaCamera, FaTruck, FaSeedling, FaLaptop, FaMicrophone } from "react-icons/fa6";
import SectionTitle from "@/components/common/SectionTitle";

// Each category opens All Equipment with that category already filtered
const categories = [
  { name: "Construction Equipment", icon: FaTractor },
  { name: "Photography Equipment", icon: FaCamera },
  { name: "Vehicles & Transportation", icon: FaTruck },
  { name: "Agriculture Equipment", icon: FaSeedling },
  { name: "Electronics", icon: FaLaptop },
  { name: "Event Equipment", icon: FaMicrophone },
];

export default function Categories() {
  return (
    <section className="bg-base-200 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle title="Popular Categories" subtitle="Find what you need by category." />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ name, icon: Icon }, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <Link
                href={`/equipment?category=${encodeURIComponent(name)}`}
                className="flex h-full items-center gap-4 rounded-xl border border-base-300 bg-base-100 p-6 shadow-sm transition hover:border-primary hover:shadow-lg"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary/10 text-2xl text-primary">
                  <Icon />
                </span>
                <span className="text-lg font-bold">{name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}