// components/home/FeaturedEquipment.jsx
"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionTitle from "@/components/common/SectionTitle";
import EquipmentCard from "@/components/equipment/EquipmentCard";
import CardSkeleton from "@/components/equipment/CardSkeleton";
import useApiData from "@/lib/useApiData";

export default function FeaturedEquipment() {
  // The server returns 6 approved items (MongoDB limit(6))
  const { data, loading, error } = useApiData("/equipment/featured");

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
      <SectionTitle title="Featured Equipment" subtitle="Hand-picked equipment ready to rent today." />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading && <CardSkeleton count={6} />}

        {/* Each card fades up one after another (stagger with index * 0.1) */}
        {data?.map((item, index) => (
          <motion.div
            key={item._id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <EquipmentCard item={item} />
          </motion.div>
        ))}
      </div>

      {error && <p className="text-center text-error">Could not load equipment. Please try again later.</p>}
      {data?.length === 0 && <p className="text-center opacity-70">No equipment available yet.</p>}

      <div className="mt-10 text-center">
        <Link href="/equipment" className="btn btn-primary">View All Equipment</Link>
      </div>
    </section>
  );
}